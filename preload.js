/* Puente seguro renderer ⇄ main para los controles de ventana. */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('jarvisWindow', {
  minimize: () => ipcRenderer.send('win:minimize'),
  toggleMaximize: () => ipcRenderer.send('win:toggle-maximize'),
  close: () => ipcRenderer.send('win:close'),
  onMaximizeChange: (cb) => {
    ipcRenderer.on('win:maximize-state', (_event, isMaximized) => cb(isMaximized));
  }
});
