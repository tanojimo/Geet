const {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  protocol,
  net,
} = require("electron");
const fs = require("fs");
const path = require("node:path");
const { parseFile } = require("music-metadata");
const dataBase = require("better-sqlite3");
const { pathToFileURL } = require("node:url");
const { readable, Readable } = require("node:stream");
const { bytes } = require("node:stream/consumers");

protocol.registerSchemesAsPrivileged([
  {
    scheme: "app",
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      stream: true,
    },
  },
]);

const configPath = path.join(app.getPath("userData"), "playerInfo.json");
const isDev = !app.isPackaged;
const db = new dataBase(path.join(app.getPath("userData"), "songs.db"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

const schema = `
  CREATE TABLE IF NOT EXISTS albums(
    id     INTEGER PRIMARY KEY,
    name   TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS folders(
    id     INTEGER PRIMARY KEY,
    name   TEXT,
    path   TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS artists(
    id     INTEGER PRIMARY KEY,
    name   TEXT NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS playlists(
    id     INTEGER PRIMARY KEY,
    name   TEXT NOT NULL
    );
    
    CREATE TABLE IF NOT EXISTS songs(
    id            INTEGER PRIMARY KEY,
    title         TEXT NOT NULL DEFAULT "Unknown Song",
    path          TEXT UNIQUE,
    albumId       INTEGER REFERENCES albums(id) ON DELETE SET NULL,
    folderId      INTEGER REFERENCES folders(id) ON DELETE SET NULL,
    codec         TEXT,
    duration      REAL,
    bitRate       REAL,
    sampleRate    REAL,
    cover         BLOB,
    coverMime     TEXT,
    releaseYear   INTEGER,
    isFav         INTEGER NOT NULL DEFAULT 0,
    totalPlay     INTEGER NOT NULL DEFAULT 0
    );
    
    CREATE TABLE IF NOT EXISTS artistToSong(
      artistId     INTEGER NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
      songId         INTEGER NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
      PRIMARY KEY    (artistId, songId)
      );

    CREATE TABLE IF NOT EXISTS playlistToSong(
      playlistId     INTEGER NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
      songId         INTEGER NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
      PRIMARY KEY    (playlistId, songId)
    );
      `;
db.exec(schema);

const insert = (table, val, val1) => {
  const insertPrep = {
    song: db.prepare(
      `INSERT INTO songs (title, path, albumId, folderId, codec, duration, bitRate, sampleRate, cover, coverMime, releaseYear)
      VALUES (@title, @path, @albumId, @folderId, @codec, @duration, @bitRate, @sampleRate, @cover, @coverMime, @releaseYear)`,
    ),
    album: db.prepare("INSERT INTO albums (name) VALUES (?)"),
    artist: db.prepare("INSERT INTO artists (name) VALUES (?)"),
    playlist: db.prepare("INSERT INTO playlists (name) VALUES (?)"),
    folder: db.prepare("INSERT INTO folders (name, path) VALUES (?, ?)"),
  };
  if (table === "album") {
    const r = insertPrep.album.run(val);
    return r;
  } else if (table === "artist") {
    const r = insertPrep.artist.run(val);
    return r;
  } else if (table === "playlist") {
    const r = insertPrep.playlist.run(val);
    return r;
  } else if (table === "folder") {
    const r = insertPrep.folder.run(val, val1);
    return r;
  } else if (table === "song") {
    const r = insertPrep.song.run(val);
    return r;
  } else {
    return null;
  }
};

const linkArtistToSong = db.prepare(`
  INSERT OR IGNORE INTO artistToSong (artistId, songId)
  VALUES (?, ?)
  `);

const find = (table, val) => {
  const findPrep = {
    song: db.prepare("SELECT id FROM songs WHERE path = ?"),
    album: db.prepare("SELECT id FROM albums WHERE name = ?"),
    artist: db.prepare("SELECT id FROM artists WHERE name = ?"),
    playlist: db.prepare("SELECT id FROM playlists WHERE name = ?"),
    folder: db.prepare("SELECT id FROM folders WHERE path = ?"),
  };
  if (table === "album") {
    const r = findPrep.album.get(val);
    return r;
  } else if (table === "artist") {
    const r = findPrep.artist.get(val);
    return r;
  } else if (table === "playlist") {
    const r = findPrep.playlist.get(val);
    return r;
  } else if (table === "folder") {
    const r = findPrep.folder.get(val);
    return r;
  } else if (table === "song") {
    const r = findPrep.song.get(val);
    return r;
  } else {
    return null;
  }
};
const getAll = db.prepare("SELECT * FROM songs");
const getAllFromFolder = db.prepare("SELECT * FROM songs WHERE folderId = ?");
const getPath = db.prepare("SELECT path FROM songs WHERE id = ?");
const getIsFav = db.prepare("SELECT isFav FROM songs WHERE id = ?");
const getAllPlaylist = db.prepare("SELECT * FROM playlists");
const getAllPlaylistId = db.prepare("SELECT id FROM playlists");
const getAllSongsFromPlaylist = db.prepare(
  "SELECT playlistId, songId FROM playlistToSong ORDER BY playlistId",
);

const getArtist = db.prepare(`
  SELECT artists.name
  FROM artists
  JOIN artistToSong ats ON ats.artistId = artists.id
  WHERE ats.songId = ?  
`);
const getAllFolder = db.prepare(`
  SELECT id, name, path
  FROM folders  
`);

const setIsFav = db.prepare("UPDATE songs SET isFav = ? WHERE id = ?");
const addPlaylist = db.prepare("INSERT INTO playlists (name) VALUES (?)");
const addSongToPlaylist = db.prepare(
  "INSERT OR IGNORE INTO playlistToSong (playlistId, songId) VALUES (?, ?)",
);

const deletePlaylist = db.prepare("DELETE FROM playlists WHERE id = ?");
const deletePlayListToSongConnection = db.prepare(
  "DELETE FROM playlistToSong WHERE playlistId = ?",
);
const delteSongFromPlaylist = db.prepare(
  "DELETE FROM playlistToSong WHERE playlistId = ? AND songId = ?",
);

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "Geet",
    titleBarStyle: "hidden",
    resizable: true,
    ...(process.platform !== "darwin" ? { titleBarOverlay: true } : {}),
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      enableRemoteModule: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL("http://localhost:5173");

  win.setMenuBarVisibility(false);

  if (isDev) {
    win.webContents.once("dom-ready", () => {
      win.webContents.openDevTools();
      setTimeout(() => {
        win.webContents.reload();
      }, 500);
    });
  }
}

// Windows Controls

ipcMain.on("window:minimize", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.minimize();
});

ipcMain.on("window:close", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.close();
});

ipcMain.handle("window:toggle-maximize", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return false;

  if (win.isMaximized()) {
    win.unmaximize();
  } else {
    win.maximize();
  }

  return win.isMaximized();
});

ipcMain.handle("window:is-maximized", (event) => {
  return BrowserWindow.fromWebContents(event.sender)?.isMaximized() ?? false;
});

// Folder Prompt

ipcMain.handle("folder:prompt", async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);

  const r = await dialog.showOpenDialog(win, {
    properties: ["openDirectory", "multiSelections"],
    filters: [
      { name: "Audio Files", extensions: ["mp3", "ogg", "flac", "wav", "m4a"] },
    ],
  });

  if (r.canceled || r.filePaths.length == 0) {
    return [];
  }

  let skipped = 0;
  let failed = 0;
  let imported = 0;

  const folderPaths = r.filePaths;
  for (const folderPath of folderPaths) {
    const s = await fs.readdir(folderPath, {
      withFileTypes: true,
    });
    const songs = s
      .filter(
        (song) =>
          song.isFile() &&
          [".mp3", ".ogg", ".flac", ".wav", ".m4a"].includes(
            path.extname(song.name).toLowerCase(),
          ),
      )
      .map((song) => ({
        name: song.name,
        path: path.join(folderPath, song.name),
      }));

    for (const song of songs) {
      if (find("song", song.path)) {
        skipped++;
        continue;
      }
      try {
        const metaData = await parseFile(song.path);
        let songId, folderId, albumId, artistId;

        const albumName = metaData.common?.album?.trim() || null;
        const artistString =
          metaData.common.artist || metaData.common.artist?.join(", ") || "";
        const artists = artistString.split(",").map((name) => name.trim());
        const title =
          metaData.common.title?.trim() ||
          path.basename(song.path, path.extname(song.path));

        const foundFolder = find("folder", folderPath);
        if (!foundFolder) {
          let name = path.basename(folderPath);
          const result = insert("folder", name, folderPath);
          folderId = Number(result.lastInsertRowid);
        } else {
          folderId = foundFolder?.id;
        }
        if (albumName) {
          const foundAlbum = find("album", albumName);
          if (!foundAlbum) {
            const result = insert("album", albumName);
            albumId = Number(result.lastInsertRowid);
          } else {
            albumId = foundAlbum?.id;
          }
        }

        const result = insert("song", {
          title: title,
          path: song.path,
          albumId: albumId,
          folderId: folderId,
          codec: metaData.format?.codec ?? "Unknown",
          duration: metaData.format?.duration ?? null,
          bitRate: metaData.format?.bitrate ?? null,
          sampleRate: metaData.format?.sampleRate ?? null,
          cover: metaData.common.picture?.[0]?.data ?? null,
          coverMime: metaData.common.picture?.[0]?.format ?? null,
          releaseYear: metaData.common?.year ?? null,
        });
        songId = result.lastInsertRowid;

        artists.forEach((artist) => {
          const foundArtist = find("artist", artist);
          if (!foundArtist) {
            const result = insert("artist", artist);
            artistId = result.lastInsertRowid;
          } else {
            artistId = foundArtist?.id;
          }
          linkArtistToSong.run(artistId, songId);
        });
        imported++;
      } catch (e) {
        failed++;
        return e;
      }
    }
  }
  return { skipped: skipped, imported: imported, failed: failed };
});

ipcMain.handle("song:data", () => {
  let data = getAll.all();
  data.forEach((song, i) => {
    song.artists = getArtist.all(song.id).map((artist) => artist.name);
    let coverUrl = null;
    if (song.cover && song.coverMime) {
      coverUrl = `data:${song.coverMime};base64,${Buffer.from(song.cover).toString("base64")}`;
    }
    song.cover = coverUrl;
  });
  return data;
});

ipcMain.handle("song:allFolder", () => {
  let folders = getAllFolder.all();
  return folders;
});

ipcMain.handle("get:playerInfo", () => {
  try {
    if (!fs.existsSync(configPath)) {
      fs.writeFileSync(configPath, JSON.stringify({}, null, 2));
    }
    return JSON.parse(fs.readFileSync(configPath, "utf-8"));
  } catch (error) {
    console.error("Faied to read playerinfo: ", error);
    return {};
  }
});

ipcMain.handle("set:playerInfo", (event, info) => {
  fs.writeFileSync(configPath, JSON.stringify(info, null, 2));
});

ipcMain.handle("set:isFav", (event, id) => {
  const song = getIsFav.get(id);
  const answer = song.isFav == 1 ? 0 : 1;
  setIsFav.run(answer, id);
});

ipcMain.handle("get:songsFromFolder", (event, id) => {
  const song = getAllFromFolder.all(id);
  song.forEach((val, i) => {
    val.artists = getArtist.all(val.id).map((artist) => artist.name);
    let coverUrl = null;
    if (val.cover && val.coverMime) {
      coverUrl = `data:${val.coverMime};base64,${Buffer.from(val.cover).toString("base64")}`;
    }
    val.cover = coverUrl;
  });
  return song;
});

ipcMain.handle("get:allSongsFromPlaylists", () => {
  console.log("get:allSongsFromPlaylists ran");
  const playlists = getAllPlaylistId.all();
  const songs = getAllSongsFromPlaylist.all();
  console.log(playlists);
  console.log(songs);
  return playlists.map((playlist) =>
    songs
      .filter((song) => song.playlistId == playlist.id)
      .map((song) => song.songId),
  );
});

ipcMain.handle("get:allPlaylists", () => {
  console.log("get:allPlaylists ran");
  const playlist = getAllPlaylist.all();
  return playlist;
});

ipcMain.handle("add:playlist", (event, name) => {
  console.log("add:playlist ran");
  addPlaylist.run(name);
  return name;
});

ipcMain.handle("add:songToPlaylist", (event, songIdArray, playlistId) => {
  console.log("add:songToPlaylist ran");
  console.log(songIdArray);
  console.log(playlistId);
  songIdArray.forEach((val) => {
    addSongToPlaylist.run(playlistId, val);
  });
});

ipcMain.handle("delete:songInPlaylist", (event, playlistId, songId) => {
  console.log("delete:songInPlaylist ran");
  console.log("SOng ID: ", songId);
  console.log("playlistId: ", playlistId);
  delteSongFromPlaylist.run(playlistId, songId);
});

ipcMain.handle("delete:playlist", (event, id) => {
  console.log("delete:playlist ran");
  deletePlaylist.run(id);
  deletePlayListToSongConnection.run(id);
});

app.whenReady().then(async () => {
  protocol.handle("app", async (request) => {
    const url = new URL(request.url);

    if (url.hostname !== "music") {
      return new Response("Not Found", { status: 404 });
    }

    const songId = Number(url.pathname.slice(1));

    if (!Number.isSafeInteger(songId) || songId <= 0) {
      return new Response("Song Id not found", { status: 404 });
    }

    const song = getPath.get(songId);

    if (!song) {
      return new Response("Song not found", { status: 404 });
    }

    try {
      const filePath = song.path;
      const stat = await fs.promises.stat(filePath);
      const size = stat.size;
      const extName = path.extname(filePath).toLowerCase();

      const mimeTypes = {
        ".mp3": "audio/mpeg",
        ".flac": "audio/flac",
        ".wav": "audio/wav",
        ".m4a": "audio/mp4",
        ".aac": "audio/aac",
        ".ogg": "audio/ogg",
        ".opus": "audio/ogg",
      };

      const headers = {
        "Content-Type": mimeTypes[extName] || "application/octet-stream",
        "Accept-Ranges": "bytes",
      };

      if (request.method === "HEAD") {
        headers["Content-Length"] = String(size);
        return new Response(null, {
          status: 200,
          headers,
        });
      }

      const range = request.headers.get("range");
      let start = 0;
      let end = size - 1;
      let status = 200;

      if (range) {
        const match = range.match(/^bytes=(\d*)-(\d*)$/);

        if (!match) {
          return new Response(null, {
            status: 416,
            headers: {
              "Content-Range": `bytes */${size}`,
            },
          });
        }

        const [, rangeStart, rangeEnd] = match;

        if (rangeStart == "") {
          const suffixLength = Number(rangeEnd);

          if (suffixLength <= 0) {
            return new Response(null, { status: 416 });
          }

          start = Math.max(size - suffixLength, 0);
        } else {
          start = Number(rangeStart);

          if (rangeEnd !== "") {
            end = Math.min(Number(rangeEnd), size - 1);
          }
        }

        if (
          !Number.isSafeInteger(start) ||
          !Number.isSafeInteger(end) ||
          start < 0 ||
          start >= size ||
          end < start
        ) {
          return new Response(null, {
            status: 416,
            headers: {
              "Content-Range": `bytes */${size}`,
            },
          });
        }

        status = 206;

        headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
      }
      headers["Content-Length"] = String(end - start + 1);

      const stream = fs.createReadStream(filePath, {
        start,
        end,
      });

      return new Response(Readable.toWeb(stream), {
        status,
        headers,
      });
    } catch (error) {
      console.error("Song Failed to fetch:", error);
      return new Response("Song Failed to fetch", { status: 500 });
    }
  });

  if (isDev) {
    try {
      const {
        default: installExtension,
        REACT_DEVELOPER_TOOLS,
      } = require("electron-devtools-installer");
      const name = await installExtension(REACT_DEVELOPER_TOOLS);
    } catch (e) {
      console.log("ERROR: ", e);
    }
  }
  createWindow();
});
