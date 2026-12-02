import os from 'node:os'
import path from 'node:path'

export const APPDATADIR=path.join((function(){
	let res=null
	if(process.platform==='win32'){
		res=process.env.LOCALAPPDATA||path.join(os.homedir(),'AppData','Local')
	}else if(process.platform==='linux'){
		res=process.env.XDG_STATE_HOME||path.join(os.homedir(),'.local','state')
	}else{
		throw new Error(`Unsupported platform: ${process.platform}`)
	}
	if(!res){
		throw new Error(`Can not get AppData dir`)
	}
	return res
})(),'zz')
export const LOGSDIR=path.join(APPDATADIR,'logs');
export const MODSDIR=path.join(APPDATADIR,'mods');
export const DEFAULT_HEIGHT=600
export const DEFAULT_WIDTH=800
export let mainWindId

export function setMainWindId(str){
  mainWindId=str
}