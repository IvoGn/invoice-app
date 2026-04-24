const { app, BrowserWindow, ipcMain, dialog, screen } = require('electron');
const path = require('path');

let previewWindow = null;
let mainWindow = null;
let splashWindow = null; // Neu

const iconPath = path.join(__dirname, 'assets', 'CSVToPDF.ico');

ipcMain.handle('open-preview-window', () => {
  if (previewWindow) {
    previewWindow.focus();
    return;
  }
  previewWindow = new BrowserWindow({
    width: 800,
    height: 900,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });
  previewWindow.loadFile(path.join(__dirname, 'preview.html'));
  previewWindow.on('closed', () => {
    previewWindow = null;
  });
});

ipcMain.on('send-preview-pdf', (event, pdfBuffer) => {
  if (previewWindow) {
    previewWindow.webContents.send('preview-pdf', pdfBuffer);
  }
});

ipcMain.handle('open-file-dialog', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'CSV Dateien', extensions: ['csv'] }]
  });

  if (canceled) return null;
  return filePaths[0];
});

ipcMain.handle('select-output-folder', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openDirectory'] });
  return result.canceled ? null : result.filePaths[0];
});

ipcMain.on('send-preview-data', (event, invoiceData, companyData, invoiceNumber) => {
  if (previewWindow) {
    previewWindow.webContents.send('preview-data', invoiceData, companyData, invoiceNumber);
  }
});

// Haupt- und Splash-Fenster erstellen
function createWindow() {
  // Bildschirmgröße ermitteln
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  // Splash-Fenster in voller Bildschirmgröße
  splashWindow = new BrowserWindow({
    width,
    height,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    show: true,
  });

  splashWindow.loadFile(path.join(__dirname, 'splash.html'));

  // Hauptfenster vorbereiten (noch nicht anzeigen)
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    icon: iconPath,
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  mainWindow.maximize(); // wie bisher

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Splash bleibt kurz sichtbar – dann Hauptfenster
  mainWindow.webContents.on('did-finish-load', () => {
    setTimeout(() => {
      if (splashWindow) {
        splashWindow.close();
        splashWindow = null;
      }
      mainWindow.show();
    }, 1500); // z. B. 1,5 Sekunden
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});