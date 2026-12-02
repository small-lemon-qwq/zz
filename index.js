import path from 'node:path'
import {logger} from './log.js'
import {setMainWindId,mainWindId} from './values.js'
<<<<<<< HEAD
import {createWind,id2wind} from './windows.js'
=======
import {createWind,genWindId,id2wind} from './windows.js'
>>>>>>> 1702420 (save progress)
import {app,Menu} from 'electron'
import {createModsManagerWind} from './mods.js'

app.whenReady().then(()=>{
	logger.info('main process started')
<<<<<<< HEAD
	setMainWindId(createWind('index.html'))
=======
	setMainWindId(createWind(genWindId(),'index.html'))
>>>>>>> 1702420 (save progress)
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
<<<<<<< HEAD
					{ label:'New window',click: () => {setMainWindId(createWind('index.html'))} }
        ]
=======
					{ label:'New window',click: () => {setMainWindId(createWind(genWindId(),'https://www.bilibili.com/video/BV1GJ411x7h7/',{URL:true}))} } ]
>>>>>>> 1702420 (save progress)
      },
      {
        label: 'Settings',
        submenu: [
					{ label:'Mods manager',click: () => {createModsManagerWind()} }
        ]
      }
    ])
  )
})