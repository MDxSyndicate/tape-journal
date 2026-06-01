// Electron main process — creates the app window and handles screenshot storage
const { app, BrowserWindow, Menu, ipcMain, shell, protocol, net } = require('electron');
const path = require('path');
const fs = require('fs');
const url = require('url');

let mainWindow;

function getScreenshotDir() {
  const dir = path.join(app.getPath('userData'), 'screenshots');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

// Register a custom protocol "tjshot://" that serves screenshots from the userData dir.
// This avoids file:// security restrictions while keeping access scoped to our screenshots folder.
protocol.registerSchemesAsPrivileged([
  { scheme: 'tjshot', privileges: { secure: true, supportFetchAPI: true, stream: true, bypassCSP: true } },
]);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#080c0d',
    title: 'TAPE Journal',
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: true,
    },
  });

  mainWindow.loadFile('index.html');

  mainWindow.webContents.setWindowOpenHandler(({ openURL }) => {
    shell.openExternal(openURL);
    return { action: 'deny' };
  });

  buildMenu();
}

function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac ? [{
      label: app.name,
      submenu: [
        { role: 'about' }, { type: 'separator' },
        { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' },
        { type: 'separator' }, { role: 'quit' },
      ],
    }] : []),
    {
      label: 'File',
      submenu: [
        {
          label: 'Backup Now (Export to Excel)',
          accelerator: 'CmdOrCtrl+B',
          click: () => mainWindow.webContents.executeJavaScript(
            `document.querySelector('button[data-action="export"]')?.click()`
          ),
        },
        {
          label: 'Show Screenshots Folder',
          click: () => shell.openPath(getScreenshotDir()),
        },
        {
          label: 'Show Downloads Folder',
          click: () => shell.openPath(app.getPath('downloads')),
        },
        { type: 'separator' },
        { role: isMac ? 'close' : 'quit' },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' }, { role: 'redo' }, { type: 'separator' },
        { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' }, { role: 'forceReload' }, { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' },
        { type: 'separator' }, { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Window',
      submenu: [{ role: 'minimize' }, { role: 'zoom' }, { role: 'close' }],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// IPC handlers — screenshot management
ipcMain.handle('screenshot:save', async (event, { tradeId, originalName, buffer }) => {
  try {
    const baseDir = getScreenshotDir();
    const tradeDir = path.join(baseDir, String(tradeId).replace(/[^a-zA-Z0-9_-]/g, '_'));
    if (!fs.existsSync(tradeDir)) fs.mkdirSync(tradeDir, { recursive: true });
    const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const ts = Date.now();
    const filename = `${ts}_${safeName}`;
    const fullPath = path.join(tradeDir, filename);
    fs.writeFileSync(fullPath, Buffer.from(buffer));
    // Return a tjshot:// URL so the renderer can display it
    const baseDirNorm = baseDir.replace(/\\/g, '/');
    const fullPathNorm = fullPath.replace(/\\/g, '/');
    const relPath = fullPathNorm.replace(baseDirNorm + '/', '');
    return { ok: true, filename, path: fullPath, url: `tjshot://${relPath}` };
  } catch (err) {
    console.error('saveScreenshot failed:', err);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('screenshot:delete', async (event, filePath) => {
  try {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('screenshot:open', async (event, filePath) => {
  try {
    await shell.openPath(filePath);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('screenshot:dir', async () => {
  return getScreenshotDir();
});

app.whenReady().then(() => {
  // Handle tjshot:// requests by reading from the screenshots folder.
  protocol.handle('tjshot', (request) => {
    try {
      const reqUrl = new URL(request.url);
      // tjshot://<relative path inside screenshots dir>
      const relPath = decodeURIComponent(reqUrl.pathname.replace(/^\/+/, '') || reqUrl.host);
      const fullPath = path.join(getScreenshotDir(), reqUrl.host, reqUrl.pathname);
      // Reconstruct robustly: tjshot://hostpart/restofpath -> hostpart/restofpath
      const reconstructed = path.join(getScreenshotDir(), (reqUrl.host || '') + reqUrl.pathname);
      const safe = path.normalize(reconstructed);
      // Security: ensure the resolved path is inside screenshots dir
      if (!safe.startsWith(getScreenshotDir())) {
        return new Response('Forbidden', { status: 403 });
      }
      if (!fs.existsSync(safe)) return new Response('Not found', { status: 404 });
      return net.fetch('file://' + safe);
    } catch (err) {
      return new Response('Error: ' + err.message, { status: 500 });
    }
  });

  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
