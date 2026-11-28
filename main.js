const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({ width: 1360, height: 840, minWidth: 1000, minHeight: 640, useContentSize: true, autoHideMenuBar: true });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
