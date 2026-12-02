import path from 'node:path'
import { pathToFileURL } from 'node:url';
const {logger}=await((async function(){
    return await import(pathToFileURL(path.resolve(process.env.APPWORKDIR,'log.js')).href);
})())
const {setMainWindId,mainWindId}=await((async function(){
    return await import(pathToFileURL(path.resolve(process.env.APPWORKDIR,'values.js')).href);
})())
const {createWind,genWindId,id2wind}=await((async function(){
    return await import(pathToFileURL(path.resolve(process.env.APPWORKDIR,'windows.js')).href);
})())
const {createModsManagerWind}=await((async function(){
    return await import(pathToFileURL(path.resolve(process.env.APPWORKDIR,'mods.js')).href);
})())
import {app,Menu} from 'electron'
import prompt from 'custom-electron-prompt'

app.whenReady().then(()=>{
  while(1){
    if(mainWindId==0)continue
    id2wind.get(mainWindId).setMenu(
      Menu.buildFromTemplate([
        {
          label: 'View',
          submenu: [
            { role: 'toggleDevTools', label: 'Dev tools' },
            { label: 'Load URL',click: async()=>{
              const url=await prompt(
                {
                  title: 'input URL',
                  label: 'URL:',
                  type: 'input',
                  value: '',
                  inputAttrs: {
                    type: 'text',
                    placeholder: 'input URL to load'
                  }
                }
              )
              if(url==0)return
              id2wind.get(mainWindId).loadURL(url)
            }}
          ]
        },
        {
          label: 'Task',
          submenu: [
            { label:'New window',click: () => {setMainWindId(createWind(genWindId(),'https://www.bilibili.com/video/BV1GJ411x7h7/',{URL:true}))} } ]
        },
        {
          label: 'Settings',
          submenu: [
            { label:'Mods manager',click: () => {createModsManagerWind()} }
          ]
        }
      ])
    )
    break
  }
})