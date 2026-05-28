import { contextBridge, ipcRenderer } from "electron";

export type LumiApi = {
  quit: () => Promise<void>;
  resetPosition: () => Promise<void>;
};

const api: LumiApi = {
  quit: () => ipcRenderer.invoke("app:quit"),
  resetPosition: () => ipcRenderer.invoke("window:reset-position")
};

contextBridge.exposeInMainWorld("lumi", api);
