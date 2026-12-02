import {BrowserWindow,ipcMain,webContents} from 'electron'
import {DEFAULT_WIDTH,DEFAULT_HEIGHT} from './values.js'
import crypto from 'node:crypto'
import path from 'node:path'
import {logger} from './log.js'

export const id2wind=new Map()
export const wind2id=new Map()
export function genWindId(){
  return crypto.randomUUIDv7()
}
export function createWind(id,html,set={}){
  let wind=new BrowserWindow({
    width: set['width'] || DEFAULT_WIDTH,
    height: set['height'] || DEFAULT_HEIGHT,
    webPreferences: {
      preload: path.join(import.meta.dirname,'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      additionalArguments: [
        `--id=${id}`
      ]
    }
  })
  id2wind.set(id,wind)
  wind2id.set(wind,id)
  logger.info({id:id,html:html},'window created')
  wind.loadFile(html)
  return id
}
export function windHandle(id,callback){
  ipcMain.handle(`query: ${id}`,callback)
}
export function windListen(id,callback){
  ipcMain.on(`msg-renderer: ${id}`, (event, data) => {
    callback(data)
    logger.info({id:id},'get data from window')
  })
}
export function send2Wind(id,data){
  webContents.send(`msg-main: ${id}`,data)
  logger.info({id:id},'send data to window')
}