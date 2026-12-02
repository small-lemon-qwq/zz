import path from 'node:path'
import {logger} from './log.js'
import {setMainWindId,mainWindId} from './values.js'
import {createWind,genWindId,id2wind} from './windows.js'
import {app,Menu} from 'electron'
import {createModsManagerWind} from './mods.js'
import {run_all_mods} from './mods.js'

process.env.APPWORKDIR=import.meta.dirname

app.whenReady().then(()=>{
	logger.info('main process started')
	setMainWindId(createWind(genWindId(),'index.html'))
  id2wind.get(mainWindId).setMenu(
    Menu.buildFromTemplate([
      {
        label: 'View',
        submenu: [
          { role: 'toggleDevTools', label: 'Dev tools' }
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
  try{
    run_all_mods()
  }catch(err){
    throw(err)
    process.exit(1)
  }
})