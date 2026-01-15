const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    title: "My little calendar",
    width: 1300,
    height: 800,
    resizable: true,
    maximizable: true,
    fullscreenable: true,
    frame: true, 
    transparent: false,
    background: "#00000000",
    webPreferences: {
      contextIsolation: false
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});