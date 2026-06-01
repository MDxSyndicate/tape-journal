// Preload script — secure bridge between Electron and the web UI
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Save a screenshot to userData/screenshots/<tradeId>/<filename>
  saveScreenshot: (args) => ipcRenderer.invoke('screenshot:save', args),
  // Delete a screenshot file
  deleteScreenshot: (path) => ipcRenderer.invoke('screenshot:delete', path),
  // Open an image file in the system viewer
  openImage: (path) => ipcRenderer.invoke('screenshot:open', path),
  // Get the screenshots folder path
  getScreenshotDir: () => ipcRenderer.invoke('screenshot:dir'),
});
