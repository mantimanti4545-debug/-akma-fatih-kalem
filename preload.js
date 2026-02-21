const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  aiBackground: () => ipcRenderer.invoke("ai-background"),
  aiImage: (prompt) => ipcRenderer.invoke("ai-image", prompt)
});