const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("windowControls", {
  minimize: () => ipcRenderer.send("window:minimize"),
  toggleMaximize: () => ipcRenderer.invoke("window:toggle-maximize"),
  close: () => ipcRenderer.send("window:close"),
  isMaximized: () => ipcRenderer.invoke("window:is-maximized"),
});

contextBridge.exposeInMainWorld("musicAPI", {
  songData: () => ipcRenderer.invoke("song:data"),
  folderData: () => ipcRenderer.invoke("song:allFolder"),
  setIsFav: (id) => ipcRenderer.invoke("set:isFav", id),
  getAllPlaylists: () => ipcRenderer.invoke("get:allPlaylists"),
  getAllSongsFromPlaylists: () =>
    ipcRenderer.invoke("get:allSongsFromPlaylists"),
});

contextBridge.exposeInMainWorld("electronAPI", {
  folderPrompt: () => ipcRenderer.invoke("folder:prompt"),
  getSongFromFolder: (id) => ipcRenderer.invoke("get:songsFromFolder", id),
  getPlayerInfo: () => ipcRenderer.invoke("get:playerInfo"),
  setPlayerInfo: (info) => ipcRenderer.invoke("set:playerInfo", info),
  addPlaylist: (name) => ipcRenderer.invoke("add:playlist", name),
  addSongToPlaylist: (songIdArray, playlistId) =>
    ipcRenderer.invoke("add:songToPlaylist", songIdArray, playlistId),
  deletePlaylist: (id) => ipcRenderer.invoke("delete:playlist", id),
  deleteSongFromPlaylist: (songId, playlistId) =>
    ipcRenderer.invoke("delete:songInPlaylist", songId, playlistId),
});
