import pino from 'pino';
import crypto from 'node:crypto'
import path from 'node:path'
import fs from 'node:fs'
import {LOGSDIR} from './values.js'

try{
	await fs.promises.mkdir(LOGSDIR, { recursive: true })
}catch(err){
	console.error('Failed:', err)
	throw err
}
const loggerFile=path.join(LOGSDIR,`${crypto.randomUUIDv7()}.log`);
export const logger=pino(
	{ level: 'info' },
	pino.multistream([
		{ stream: process.stdout },
		{
		stream: pino.destination({
			dest: loggerFile,
			sync: false
		})
		}
	])
)
logger.info({filename:loggerFile},'Logger loaded')