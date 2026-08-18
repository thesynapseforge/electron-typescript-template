import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("argusAPI", {
  versjon: "1.0.0",
});

console.log("Preload-script kjørt");
