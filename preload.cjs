const { contextBridge, ipcRenderer } = require('electron')
const id=process.argv.find(item =>
  item.startsWith('--id=')
).substring(5);
console.log(`window id: ${id}`)
contextBridge.exposeInMainWorld('electronAPI',{
  query: (data) => ipcRenderer.invoke(`query: ${id}`, data),
  send: (data) => ipcRenderer.send(`msg-renderer: ${id}`, data),
  onMessage: (callback) => {
<<<<<<< HEAD
    const listener = (_event, data) => {
      return callback(data)
    }
    ipcRenderer.on(`msg-main: ${id}`, listener)
    return () => {
      ipcRenderer.removeListener('message-from-main', listener)
    }
=======
    const listener = (_, data) => {
      callback(data)
    }
    ipcRenderer.on(`msg-main: ${id}`, listener)
    return () => {
      ipcRenderer.removeListener('msg-main: ${id}', listener)
    }
  },
  onRunJs: (callback) => {
    ipcRenderer.on(`run-js: ${id}`, (_, code) => {
        callback(code);
    });
>>>>>>> 1702420 (save progress)
  }
})