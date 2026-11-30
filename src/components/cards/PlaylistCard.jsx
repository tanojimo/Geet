import { useState } from "react";

const PlaylistCard = ({
  songs,
  handlePlayerInfo,
  playing,
  setPlaying,
  playerInfo,
  setIndividualPlaylist,
  name,
  songData,
  liked,
  playlistId,
  setSongsPerPlaylists,
}) => {
  const [tempSongs, setTempSongs] = useState([]);
  const [addSongContext, setAddSongContext] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex w-full justify-between">
        <div className="flex items-center gap-2">
          <svg
            width="800px"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 text-textgrey hover:text-white active:text-textgrey duration-75"
            onClick={() => setIndividualPlaylist(-1)}
          >
            <path
              d="M6 12H18M6 12L11 7M6 12L11 17"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p className="text-2xl/none font-bold pt-2">{name}</p>
        </div>
        {!liked && (
          <div
            className="group px-2 py-1 flex gap-2 items-center border-textgrey hover:border-accent border-4 rounded-3xl duration-75 cursor-pointer"
            onClick={() => setAddSongContext(true)}
          >
            <svg
              width="16"
              viewBox="0 0 43 43"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-text group-hover:text-accent duration-75"
            >
              <path
                d="M3.04169 21.2917H39.5417M21.2917 3.04169V39.5417"
                stroke="currentColor"
                strokeWidth="6.08333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-text text-sm mt-1 group-hover:text-text">
              Add songs
            </p>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-0">
        {songs.map((val, i) => (
          <div
            className={`${i % 2 == 0 ? "bg-bg100" : "bg-bg"} h-12 grid grid-cols-6 gap-4 px-5 hover:bg-bg200 duration-75`}
          >
            <div className="col-span-3 flex flex-row gap-3 items-center h-full">
              <div className="w-5 h-full flex justify-center items-center">
                <p>{i + 1}</p>
              </div>
              <div
                className="h-[80%] aspect-square rounded-xs flex justify-center items-center group"
                style={
                  val.cover && {
                    backgroundImage: `url("${val.cover}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }
                }
              >
                <div
                  className="w-full h-full flex justify-center items-center group-hover:bg-[rgba(0,0,0,0.3)] duration-75 cursor-pointer"
                  onClick={() => {
                    handlePlayerInfo("musicId", val.id);
                    handlePlayerInfo("currentDuration", 0);
                    setPlaying(true);
                  }}
                >
                  {playerInfo.musicId == val.id && playing ? (
                    <svg
                      width="25"
                      viewBox="0 0 28 43"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3 hidden group-hover:block"
                    >
                      <path
                        d="M4.5 4.5V38.5M23.5 4.5V38.5"
                        stroke-width="9"
                        stroke-linecap="round"
                        stroke="currentColor"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="45"
                      viewBox="0 0 39 42"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3.5 hidden group-hover:block"
                    >
                      <path
                        d="M5.4575 0.452336C4.31438 -0.174539 2.93156 -0.146883 1.80688 0.516867C0.682188 1.18062 0 2.38827 0 3.68812V37.6131C0 38.913 0.691407 40.1206 1.80688 40.7844C2.92234 41.4481 4.31438 41.4758 5.4575 40.8489L36.4325 23.8864C37.6125 23.2411 38.35 21.9966 38.35 20.6506C38.35 19.3047 37.6125 18.0601 36.4325 17.4148L5.4575 0.452336Z"
                        fill="currentColor"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <p className="mt-1 select-none">{val.title}</p>
            </div>
            <div className="col-span-2 flex items-center select-none">
              <p className="text-xs">{val.artists.join(", ")}</p>
            </div>
            <div className="col-span-1 flex items-center justify-end select-none">
              <p className="text-xs">{`${Math.floor(val.duration / 60)}:${Math.floor(val.duration) % 60}`}</p>
            </div>
          </div>
        ))}
      </div>
      <div
        className={`${!addSongContext && "hidden"} absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] flex justify-center items-center`}
      >
        <div className="w-[50%] h-[80%] relative bg-bg200 rounded-xl flex flex-col">
          <div className="w-full rounded-xl flex justify-between items-center p-4">
            <h3 className="text-xl mt-1 select-none">Add Songs</h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="w-7 text-textgrey hover:text-white duration-75 cursor-pointer active:text-textgrey"
              onClick={() => {
                setAddSongContext(false);
                setTempSongs([]);
              }}
            >
              <path
                fill="currentColor"
                d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"
              />
            </svg>
          </div>
          <div className="overflow-y-auto overflow-x-hidden">
            {songData?.map(
              (val, i) =>
                !songs.includes(val) && (
                  <div
                    className={`${i % 2 == 0 ? "bg-bg100" : "bg-bg"} h-12 grid grid-cols-6 gap-4 px-5 hover:bg-bg200 duration-75`}
                  >
                    <div className="col-span-3 min-w-0 flex flex-row gap-3 items-center h-full">
                      <div
                        className="h-[80%] aspect-square rounded-xs flex justify-center items-center group"
                        style={
                          val.cover && {
                            backgroundImage: `url("${val.cover}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                          }
                        }
                      >
                        <div className="w-full h-full flex justify-center items-center group-hover:bg-[rgba(0,0,0,0.3)] duration-75 cursor-pointer">
                          {tempSongs.includes(val.id) ? (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 640 640"
                              className="w-6 text-text hidden group-hover:block duration-75"
                              onClick={() =>
                                setTempSongs((prev) =>
                                  prev.filter((item) => item != val.id),
                                )
                              }
                            >
                              <path
                                fill="currentColor"
                                d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"
                              />
                            </svg>
                          ) : (
                            <svg
                              width="43"
                              height="43"
                              viewBox="0 0 43 43"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-5 text-text hidden group-hover:block duration-75"
                              onClick={() =>
                                setTempSongs((prev) => [...prev, val.id])
                              }
                            >
                              <path
                                d="M3.04169 21.2917H39.5417M21.2917 3.04169V39.5417"
                                stroke="currentColor"
                                strokeWidth="6.08333"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 min-w-0 flex-1 truncate select-none text-sm">
                        {val.title}
                      </p>
                    </div>
                    <div className="col-span-2 min-w-0 flex items-center select-none">
                      <p className="text-xs min-w-0 truncate">
                        {val.artists.join(", ")}
                      </p>
                    </div>
                    <div className="col-span-1 flex items-center justify-end select-none">
                      <p className="text-xs whitespace-nowrap">{`${Math.floor(val.duration / 60)}:${Math.floor(val.duration) % 60}`}</p>
                    </div>
                  </div>
                ),
            )}
          </div>
          <div className="absolute bottom-0 w-full h-12 rounded-sm bg-bg200 flex items-center justify-center">
            <button
              disabled={tempSongs.length <= 0}
              onClick={async () => {
                console.log(tempSongs);
                console.log(playlistId);
                await window.electronAPI.addSongToPlaylist(
                  tempSongs,
                  playlistId,
                );
                const songs = await window.musicAPI.getAllSongsFromPlaylists();
                setSongsPerPlaylists(songs);
                setTempSongs([]);
                setAddSongContext(false);
              }}
              className="bg-accent text-accent-dark px-6 pt-0.5 rounded-xl flex gap-2 items-center border-2 border-accent-dark hover:border-accent duration-75 cursor-pointer"
            >
              +<p className="mt-0.5 text-sm">Add</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistCard;
