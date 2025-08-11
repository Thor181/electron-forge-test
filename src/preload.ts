// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from "electron";

export interface ElectronApi {
    closeWindow(): void
}

const api: ElectronApi = {
    closeWindow: () => ipcRenderer.send('window-close')
}


contextBridge.exposeInMainWorld('electronApi', api);