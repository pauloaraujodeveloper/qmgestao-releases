"use strict";
const electron = require("electron");
const api = {
  updater: {
    status: () => electron.ipcRenderer.invoke("updater:status"),
    check: () => electron.ipcRenderer.invoke("updater:check"),
    install: () => electron.ipcRenderer.invoke("updater:install"),
    onStatus: (callback) => {
      const listener = (_event, status) => callback(status);
      electron.ipcRenderer.on("updater:status", listener);
      return () => electron.ipcRenderer.removeListener("updater:status", listener);
    }
  },
  doc: {
    savePdf: (html, filename, flatten) => electron.ipcRenderer.invoke("doc:save-pdf", html, filename, flatten),
    print: (html, printer) => electron.ipcRenderer.invoke("doc:print", html, printer)
  },
  printers: {
    list: () => electron.ipcRenderer.invoke("printers:list")
  },
  prefs: {
    get: () => electron.ipcRenderer.invoke("prefs:get"),
    set: (patch) => electron.ipcRenderer.invoke("prefs:set", patch)
  },
  drafts: {
    save: (id, data) => electron.ipcRenderer.invoke("drafts:save", id, data),
    get: (id) => electron.ipcRenderer.invoke("drafts:get", id),
    list: () => electron.ipcRenderer.invoke("drafts:list"),
    delete: (id) => electron.ipcRenderer.invoke("drafts:delete", id)
  },
  getInfo: () => electron.ipcRenderer.invoke("app:info"),
  openExternal: (url) => electron.ipcRenderer.invoke("app:open-external", url),
  loginCredentials: {
    get: () => electron.ipcRenderer.invoke("login-credentials:get"),
    set: (value) => electron.ipcRenderer.invoke("login-credentials:set", value),
    clear: () => electron.ipcRenderer.invoke("login-credentials:clear")
  },
  vault: {
    set: (value) => electron.ipcRenderer.invoke("vault:set", value),
    get: () => electron.ipcRenderer.invoke("vault:get"),
    clear: () => electron.ipcRenderer.invoke("vault:clear")
  }
};
electron.contextBridge.exposeInMainWorld("qm", api);
