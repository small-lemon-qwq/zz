<<<<<<< HEAD
import {BrowserWindow,ipcMain} from 'electron'
=======
import {BrowserWindow,ipcMain,webContents} from 'electron'
>>>>>>> 1702420 (save progress)
import {DEFAULT_WIDTH,DEFAULT_HEIGHT} from './values.js'
import crypto from 'node:crypto'
import path from 'node:path'
import {logger} from './log.js'

export const id2wind=new Map()
export const wind2id=new Map()
<<<<<<< HEAD
export function createWind(html,set={}) {
  let id=crypto.randomUUIDv7()
=======
export function genWindId(){
  return crypto.randomUUIDv7()
}
export function createWind(id,html,set={}){
>>>>>>> 1702420 (save progress)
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
<<<<<<< HEAD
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
=======
  if(false||set.URL)wind.loadURL(html)
  else wind.loadFile(html)
  return id
}
export function windHandle(id,callback){
  ipcMain.handle(`query: ${id}`,(_, data) => {
    logger.info({id:id},'get query from window')
    return callback(data)
  })
}
export function windListen(id,callback){
  ipcMain.on(`msg-renderer: ${id}`, (_, data) => {
    logger.info({id:id},'get data from window')
    callback(data)
  })
}
export function send2Wind(id,data){
  id2wind.get(id).webContents.send(`msg-main: ${id}`,data)
  logger.info({id:id},'send data to window')
}
export function windRunJS(id,code){
  logger.info({id:id},'send js code to window')
  id2wind.get(id).webContents.send(`run-js: ${id}`,code)
>>>>>>> 1702420 (save progress)
}