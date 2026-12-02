import {APPDATADIR} from './values.js'
import path from 'node:path'
import {createWind,genWindId,id2wind,windHandle,windRunJS,windListen} from './windows.js'
import {logger} from './log.js'
import fs from 'node:fs'
import * as yaml from 'js-yaml'
import {Menu,dialog} from 'electron'
import { pathToFileURL } from 'node:url';

export let ModsManagerWind=null

export function get_all_mod(){
  logger.info('get all mods')
  let dirs,res={}
  try{
    if(!fs.existsSync(path.join(APPDATADIR,'mod_dirs.json'))){
      fs.writeFileSync(path.join(APPDATADIR,'mod_dirs.json'),'{"dirs":[]}')
    }
    dirs=JSON.parse(fs.readFileSync(path.join(APPDATADIR,'mod_dirs.json')))
    logger.info({dirs:dirs},'get mod dirs')
    dirs["dirs"].forEach(dir => {
      const s=yaml.load(fs.readFileSync(path.join(dir,'settings.yml')))
      res[s['name']]=s
      res[s['name']]['dir']=dir
      res[s['name']]['yml']=String(fs.readFileSync(path.join(dir,'settings.yml')))
    })
    return res
  }catch(err){
    logger.error({err:err},'got all mods error')
    throw err
  }
}

export function run_all_mods(){
  logger.info('run all mods')
  try{
    let all=get_all_mod()
    let name2id=new Map(),cnt=0,id2name=new Map()
    for(let key in all){
      name2id.set(key,cnt)
      id2name.set(cnt,key)
      logger.info({name:key,id:cnt},'give id to mod')
      cnt++
    }
    let gr=Array.from({length:cnt},()=>[]),que=[],res=[],deg=Array.from({length:cnt},()=>0)
    for(let key in all){
      const de=all[key]['dependencies']||[]
      de.forEach(fa=>{
        logger.info({fa:name2id.get(fa),u:name2id.get(key)},'connect edge')
        gr[name2id.get(fa)].push(name2id.get(key))
      })
      deg[name2id.get(key)]=de.length
      if(de.length===0){
        que.push(name2id.get(key))
      }
    }
    while(que.length){
      let u=que.pop()
      res.push(u)
      for(let v of gr[u]){
        deg[v]--
        if(deg[v]===0){
          que.push(v)
        }
      }
    }
    logger.info({res:res},'get top sort res')
    for(let mod of res){
      if(!fs.existsSync(path.join(all[id2name.get(mod)]['dir'],'index.js'))){
        throw new Error('Mod index.js not found')
      }
      import(pathToFileURL(path.resolve(all[id2name.get(mod)]['dir'],'index.js')).href);
    }
  }catch(err){
    logger.error({err:err},'run all mods error')
    throw err
  }
}

export function delete_all_error(){
  logger.info('delete all error mods')
  let dirs
  try{
    if(!fs.existsSync(path.join(APPDATADIR,'mod_dirs.json'))){
      fs.writeFileSync(path.join(APPDATADIR,'mod_dirs.json'),'{"dirs":[]}')
    }
    dirs=JSON.parse(fs.readFileSync(path.join(APPDATADIR,'mod_dirs.json')))
    logger.info({dirs:dirs},'get mod dirs')
    let dels=[]
    dirs["dirs"].forEach(dir => {
      if(!fs.existsSync(path.join(dir,'settings.yml'))){
        dels.push(dir)
      }
    })
    logger.info({dels:dels},'got mods need to delete')
    dels.forEach(d=>{
      dirs["dirs"].splice(dirs["dirs"].indexOf(d),1)
    })
    fs.writeFileSync(path.join(APPDATADIR,'mod_dirs.json'),JSON.stringify(dirs))
  }catch(err){
    logger.error({err:err},'delete all error mods error')
    throw err
  }
}

export function delete_all(){
  logger.info('delete all mods')
  let dirs
  try{
    fs.writeFileSync(path.join(APPDATADIR,'mod_dirs.json'),'{"dirs":[]}')
  }catch(err){
    logger.error({err:err},'delete all mods error')
    throw err
  }
}

export function addMod(dir){
  logger.info({mod:dir},'add a mod')
  let dirs
  try{
    if(!fs.existsSync(path.join(APPDATADIR,'mod_dirs.json'))){
      fs.writeFileSync(path.join(APPDATADIR,'mod_dirs.json'),'{"dirs":[]}')
    }
    dirs=JSON.parse(fs.readFileSync(path.join(APPDATADIR,'mod_dirs.json')))
    dirs["dirs"].push(dir)
    fs.writeFileSync(path.join(APPDATADIR,'mod_dirs.json'),JSON.stringify(dirs))
  }catch(err){
    logger.error({err:err,mod:dir},'add a mod error')
    throw err
  }
}

export function createModsManagerWind(){
  logger.info('create mods manager window')
  if(ModsManagerWind!==null){
    if(id2wind.get(ModsManagerWind).isMinimized()) {
      id2wind.get(ModsManagerWind).restore()
    }
    id2wind.get(ModsManagerWind).show()
    id2wind.get(ModsManagerWind).focus()
    return false
  }
  ModsManagerWind=genWindId()
  windHandle(ModsManagerWind,(data)=>{
    if(data.name==="all mod"){
      try{
        return get_all_mod()
      }catch{
        return []
      }
    }
    throw new Error("qwq")
  })
  windListen(ModsManagerWind,(data)=>{
    if(data.name==="delete all mods paths"){
      try{
        delete_all()
      }catch(err){
        windRunJS(ModsManagerWind,'alert(delete all mods paths error.)');
      }
      return
    }
    if(data.name==="delete all error mods paths"){
      try{
        delete_all_error()
      }catch(err){
        windRunJS(ModsManagerWind,'alert(delete all error mods paths error.)');
      }
      return
    }
    throw new Error("qwq")
  })
  createWind(ModsManagerWind,'mods.html',{
    width: 400,
    height: 300
  })
  logger.info({id:ModsManagerWind},'mods manager window created')
  id2wind.get(ModsManagerWind).setMenu(
      Menu.buildFromTemplate([
        {
            label: 'View',
            submenu: [
              { role: 'reload' },
              { role: 'forceReload' },
              { type: 'separator' },
              { role: 'toggleDevTools' }
            ]
        },
        {
          label: 'Mods',
          submenu: [
            {label: 'Delete ALL error mods paths',click: ()=>{
              windRunJS(ModsManagerWind,'window.delete_errors()');
            }},
            {label: 'Delete ALL mods paths' ,click: ()=>{
              windRunJS(ModsManagerWind,'window.delete_all()');
            }},
            {type: 'separator' },
            {label: 'Add a mod',click:async()=>{
              const result=await dialog.showOpenDialog({
                properties:['openDirectory']
              })
              if(result.canceled)return
              addMod(result.filePaths[0])
            }},
            {label: 'Add mods' },
          ]
        },
      ])
    )
  id2wind.get(ModsManagerWind).on('closed', () => {
    logger.info({id:ModsManagerWind},'mods manager window closed')
    ModsManagerWind=null
  })
  return true
}