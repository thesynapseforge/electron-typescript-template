import { app, BrowserWindow } from "electron";
import path from "node:path";

function opprettVindu(): void {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(import.meta.dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(import.meta.dirname, "../renderer/index.html"));
  win.webContents.openDevTools();
}

app.whenReady().then(() => {
  opprettVindu();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      opprettVindu();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
