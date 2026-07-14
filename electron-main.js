/* ==========================================================================
   J.A.R.V.I.S. LITE — Electron shell
   Ventana frameless con controles propios. El servidor Node (server.js)
   se lanza solo si el puerto 8081 no responde, y se deja DESACOPLADO para
   que el bot de Telegram y el resumen de las 7:30 sigan vivos al cerrar
   la ventana (mismo comportamiento que tenía el launcher con Edge).
   Se ejecuta con un electron.exe externo:
     electron.exe electron-main.js
   ========================================================================== */
const { app, BrowserWindow, Menu, ipcMain, Tray, nativeImage } = require('electron');
const { spawn } = require('child_process');
const net = require('net');
const path = require('path');
const fs = require('fs');

const PORT = 8081;
const APP_URL = `http://127.0.0.1:${PORT}/`;

let mainWindow = null;
let tray = null;
let isQuiting = false;
let showPromise = null;
let hasCreatedWindow = false;
let interfaceSuspended = false;
let lastWindowBounds = { width: 1500, height: 950 };
let restoreMaximized = false;

function checkPort(port) {
  return new Promise((resolve) => {
    const sock = net.connect({ port, host: '127.0.0.1' });
    const done = (ok) => { sock.destroy(); resolve(ok); };
    sock.once('connect', () => done(true));
    sock.once('error', () => done(false));
    sock.setTimeout(700, () => done(false));
  });
}

function ensureDir(dir) {
  try {
    fs.mkdirSync(dir, { recursive: true });
  } catch (e) {}
}

const LOCAL_RUNTIME_DIR = path.join(process.env.LOCALAPPDATA || __dirname, 'JarvisLite');
ensureDir(LOCAL_RUNTIME_DIR);
const PID_FILE = path.join(LOCAL_RUNTIME_DIR, '.server.pid');

function checkExistingServer() {
  try {
    if (fs.existsSync(PID_FILE)) {
      const pid = parseInt(fs.readFileSync(PID_FILE, 'utf8'));
      try {
        process.kill(pid, 0);
        return true;
      } catch (e) {
        fs.unlinkSync(PID_FILE);
        return false;
      }
    }
  } catch (e) {}
  return false;
}

async function ensureServer() {
  if (await checkPort(PORT)) {
    if (await checkExistingServer()) return;
  }
  const useElectronNode = app.isPackaged;
  const serverPath = useElectronNode
    ? path.join(process.resourcesPath, 'app.asar.unpacked', 'server.js')
    : path.join(__dirname, 'server.js');
  const child = spawn(useElectronNode ? process.execPath : 'node', useElectronNode ? [serverPath] : ['server.js'], {
    cwd: __dirname,
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
    env: {
      ...process.env,
      ...(useElectronNode ? { ELECTRON_RUN_AS_NODE: '1' } : {})
    }
  });
  child.unref();
}

async function waitForServer(maxMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < maxMs) {
    if (await checkPort(PORT)) return true;
    await new Promise(r => setTimeout(r, 250));
  }
  return false;
}

function updateTrayState(suspended) {
  interfaceSuspended = suspended;
  if (!tray) return;
  tray.setToolTip(suspended ? 'Jarvis Lite · interfaz en reposo' : 'Jarvis Lite · activo');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: suspended ? 'Interfaz en reposo · renderer liberado' : 'Interfaz activa', enabled: false },
    { type: 'separator' },
    { label: 'Abrir Jarvis Lite', click: () => showJarvis() },
    { type: 'separator' },
    { label: 'Salir', click: () => { isQuiting = true; app.quit(); } },
  ]));
}

function rememberWindowState(win) {
  if (!win || win.isDestroyed()) return;
  restoreMaximized = win.isMaximized();
  if (!win.isMinimized()) {
    const bounds = win.getNormalBounds();
    if (bounds && bounds.width >= 760 && bounds.height >= 600) lastWindowBounds = bounds;
  }
}

function suspendWindowToTray(win) {
  if (!win || win.isDestroyed() || win.__trayClosing) return;
  win.__trayClosing = true;
  rememberWindowState(win);
  win.hide();
  updateTrayState(true);
  if (mainWindow === win) mainWindow = null;

  // Cierre autorizado: conserva unload y libera renderer/texturas GPU.
  win.__allowClose = true;
  setImmediate(() => {
    if (!win.isDestroyed()) win.close();
  });
  const fallback = setTimeout(() => {
    if (!win.isDestroyed()) win.destroy();
  }, 750);
  if (typeof fallback.unref === 'function') fallback.unref();
}

function createWindow() {
  const isTrayResume = hasCreatedWindow;
  hasCreatedWindow = true;
  const win = new BrowserWindow({
    ...lastWindowBounds,
    minWidth: 760,
    minHeight: 600,
    frame: false,
    backgroundColor: '#03070d',
    show: false,
    icon: path.join(__dirname, 'favicon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: true
    }
  });
  mainWindow = win;

  win.once('ready-to-show', () => {
    if (win.isDestroyed() || mainWindow !== win) return;
    if (restoreMaximized) win.maximize();
    win.show();
    win.focus();
    updateTrayState(false);
  });

  // Si el server tarda en levantar, reintenta la carga unas veces.
  let retries = 8;
  win.webContents.on('did-fail-load', () => {
    if (retries-- > 0) {
      setTimeout(() => {
        if (!win.isDestroyed()) win.loadURL(`${APP_URL}${isTrayResume ? '?trayResume=1' : ''}`);
      }, 800);
    }
  });

  win.on('maximize', () => {
    if (!win.isDestroyed()) win.webContents.send('win:maximize-state', true);
  });
  win.on('unmaximize', () => {
    if (!win.isDestroyed()) win.webContents.send('win:maximize-state', false);
  });
  // Al cerrar, la interfaz se hiberna en la bandeja: BrowserWindow se destruye
  // para liberar renderer y superficies; Tray + server.js permanecen activos.
  win.on('close', (e) => {
    if (!isQuiting && !win.__allowClose) {
      e.preventDefault();
      suspendWindowToTray(win);
    }
  });

  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null;
  });

  // F12 abre DevTools (sin menú no hay atajo por defecto)
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F12') {
      win.webContents.toggleDevTools();
      event.preventDefault();
    }
  });

  win.loadURL(`${APP_URL}${isTrayResume ? '?trayResume=1' : ''}`);
  return win;
}

ipcMain.on('win:minimize', () => { if (mainWindow) mainWindow.minimize(); });
ipcMain.on('win:toggle-maximize', () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});
ipcMain.on('win:close', () => { if (mainWindow) mainWindow.close(); });

async function showJarvis() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    if (!mainWindow.webContents.isLoadingMainFrame()) {
      mainWindow.show();
      mainWindow.focus();
      updateTrayState(false);
    }
    return mainWindow;
  }
  if (showPromise) return showPromise;
  showPromise = (async () => {
    await ensureServer();
    await waitForServer();
    if (!mainWindow || mainWindow.isDestroyed()) createWindow();
    return mainWindow;
  })();
  try {
    return await showPromise;
  } finally {
    showPromise = null;
  }
}

function createTray() {
  if (tray) return;
  let img = nativeImage.createFromPath(path.join(__dirname, 'favicon.ico'));
  if (!img.isEmpty()) img = img.resize({ width: 16, height: 16 });
  tray = new Tray(img.isEmpty() ? nativeImage.createEmpty() : img);
  updateTrayState(interfaceSuspended);
  tray.on('click', () => showJarvis());
  tray.on('double-click', () => showJarvis());
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => { showJarvis(); });
  app.on('activate', () => { showJarvis(); });

  app.setAppUserModelId('ghost.jarvis.lite');
  Menu.setApplicationMenu(null);

  app.whenReady().then(async () => {
    await ensureServer();
    await waitForServer();
    createWindow();
    createTray();
  });

  app.on('before-quit', () => { isQuiting = true; });
}

// Sin ventanas, la bandeja y el backend siguen vivos. Solo "Salir" termina.
app.on('window-all-closed', () => {
  if (isQuiting) app.quit();
});
