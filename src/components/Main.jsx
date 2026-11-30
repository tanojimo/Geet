import Home from "./tabs/Home";
// import Search from "./tabs/Search";
import Playlists from "./tabs/Playlists";
import Folders from "./tabs/Folders";
import { useState, useEffect } from "react";
// import Albums from "./tabs/Albums";
// import Artists from "./tabs/Artists";

const Main = ({
  current,
  playerInfo,
  handlePlayerInfo,
  songData,
  setSongData,
  playing,
  setPlaying,
}) => {
  // const tabs = [Home, Search, Playlists, Folders, Albums, Artists];
  const tabs = [Home, Playlists, Folders];
  const [playlists, setPlaylists] = useState([]);
  const [songsPerPlaylists, setSongsPerPlaylists] = useState([]);

  useEffect(() => {
    const ref = async () => {
      const songs = await window.musicAPI.getAllSongsFromPlaylists();
      const playlist = await window.musicAPI.getAllPlaylists();
      setPlaylists(playlist);
      setSongsPerPlaylists(songs);
    };
    ref();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto grid grid-cols-8">
      <div className="col-span-2 bg-bg200 rounded-tr-2xl p-2">
        <h1>Current Queue</h1>
      </div>
      <div className="col-span-6">
        {tabs.map(
          (Component, i) =>
            current == i && (
              <Component
                key={i}
                songData={songData}
                setSongData={setSongData}
                playerInfo={playerInfo}
                handlePlayerInfo={handlePlayerInfo}
                playing={playing}
                setPlaying={setPlaying}
                playlists={playlists}
                setPlaylists={setPlaylists}
                songsPerPlaylists={songsPerPlaylists}
                setSongsPerPlaylists={setSongsPerPlaylists}
              />
            ),
        )}
      </div>
    </div>
  );
};

export default Main;
