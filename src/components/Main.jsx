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
  setCurrentQueue,
  currentQueue,
}) => {
  // const tabs = [Home, Search, Playlists, Folders, Albums, Artists];
  const tabs = [Home, Playlists, Folders];
  const [playlists, setPlaylists] = useState([]);
  const [songsPerPlaylists, setSongsPerPlaylists] = useState([]);

  useEffect(() => {
    const ref = async () => {
      setPlaylists(await window.musicAPI.getAllPlaylists());
      setSongsPerPlaylists(await window.musicAPI.getAllSongsFromPlaylists());
    };
    ref();
  }, []);

  useEffect(() => {
    const ref = () => {
      let songs;
      if (playerInfo.mode == "home") {
        songs = [...songData];
      } else {
        songs = songData.filter((song) => playerInfo.queue?.includes(song.id));
      }
      if (playerInfo.shuffle) {
        [songs[0], songs[playerInfo.current]] = [
          songs[playerInfo.current],
          songs[0],
        ];

        for (let i = songs.length - 1; i > 1; i--) {
          const j = Math.floor(Math.random() * (i - 1)) + 1;
          [songs[i], songs[j]] = [songs[j], songs[i]];
        }
      }
      setCurrentQueue(songs);
    };

    ref();
  }, [playerInfo.mode, songData, playerInfo.shuffle]);

  return (
    <div className="flex-1 min-h-0 grid grid-cols-8">
      <div className="col-span-2 flex flex-col gap-2 bg-bg200 rounded-tr-2xl py-2 overflow-x-hidden overflow-y-auto min-h-0">
        {currentQueue.length <= 0 ? (
          <div className="w-full h-full flex flex-col justify-center items-center text-xl text-gray-600">
            No songs in queue
          </div>
        ) : (
          currentQueue.map((val, i) => (
            <div
              className="bg-bg300 shrink-0 w-full h-18 flex items-center group"
              key={i}
            >
              <div
                className="h-full aspect-square relative flex justify-center items-center select-none"
                style={{
                  backgroundImage: `url("${val?.cover}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div
                  className={`${playerInfo.musicId == val?.id ? "opacity-0" : "opacity-100"} absolute top-0 left-0 w-full h-full inset-0 bg-linear-to-l from-bg300 to-transparent group-hover:opacity-0 transition-opacity group duration-200 pointer-events-none`}
                ></div>
                {playerInfo.musicId == val?.id && playing ? (
                  <svg
                    width="25"
                    viewBox="0 0 28 43"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4.5 group-hover:z-10"
                    onClick={() => {
                      setPlaying(false);
                    }}
                  >
                    <path
                      d="M4.5 4.5V38.5M23.5 4.5V38.5"
                      strokeWidth="9"
                      strokeLinecap="round"
                      stroke="currentColor"
                    />
                  </svg>
                ) : (
                  <svg
                    width="45"
                    viewBox="0 0 39 42"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 group-hover:z-10"
                    onClick={() => {
                      console.log("Tung");
                      if (playerInfo.musicId != val.id) {
                        handlePlayerInfo("musicId", val.id);
                        handlePlayerInfo("currentDuration", 0);
                        handlePlayerInfo("current", i);
                      }
                      setPlaying(true);
                    }}
                  >
                    <path
                      d="M5.4575 0.452336C4.31438 -0.174539 2.93156 -0.146883 1.80688 0.516867C0.682188 1.18062 0 2.38827 0 3.68812V37.6131C0 38.913 0.691407 40.1206 1.80688 40.7844C2.92234 41.4481 4.31438 41.4758 5.4575 40.8489L36.4325 23.8864C37.6125 23.2411 38.35 21.9966 38.35 20.6506C38.35 19.3047 37.6125 18.0601 36.4325 17.4148L5.4575 0.452336Z"
                      fill="currentColor"
                    />
                  </svg>
                )}
              </div>
              <div className="w-full h-full flex flex-col justify-center pl-2">
                <p className="min-w-0 truncate select-none w-45 text-sm font-bold">
                  {val?.title}
                </p>
                <p className="min-w-0 truncate select-none w-30 text-xs text-gray-400">
                  {val?.artists.join(", ")}
                </p>
              </div>
              <div className="h-full w-9 flex justify-center items-center">
                <svg
                  width="32"
                  viewBox="0 0 256 256"
                  id="Flat"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 text-gray-500 hover:text-white duration-75 cursor-pointer"
                >
                  <path
                    fill="currentColor"
                    d="M104,60.0001a12,12,0,1,1-12-12A12,12,0,0,1,104,60.0001Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72.0001Zm-72,44a12,12,0,1,0,12,12A12,12,0,0,0,92,116.0001Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116.0001Zm-72,68a12,12,0,1,0,12,12A12,12,0,0,0,92,184.0001Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184.0001Z"
                  />
                </svg>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="col-span-6 min-h-0 overflow-y-auto">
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
