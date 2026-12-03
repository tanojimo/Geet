import { useState, useEffect } from "react";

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
  const [deletionContext, setDeletionContext] = useState(false);
  const [contextMenu, setContextMenu] = useState({
    visible: false,
    x: 0,
    y: 0,
    musicId: -1,
    playlistId: -1,
  });

  useEffect(() => {
    const closeMenu = () => {
      setContextMenu((prev) => ({
        ...prev,
        visible: false,
        musicId: -1,
        playlistId: -1,
      }));
    };

    window.addEventListener("click", closeMenu);
    return () => {
      window.removeEventListener("click", closeMenu);
    };
  }, []);
  return (
    <div className="flex flex-col gap-4 h-full">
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
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-2xl/none font-bold pt-2">{name}</p>
        </div>
        {!liked && (
          <div className="flex gap-2">
            <div
              className="group px-2 flex gap-2 items-center border-textgrey hover:border-accent border-2 rounded-xl duration-75 cursor-pointer"
              onClick={() => setDeletionContext(true)}
            >
              <svg
                width="32"
                viewBox="0 0 32 35"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 text-text group-hover:text-accent"
              >
                <path
                  d="M15.7929 2.56096C14.1223 2.56096 12.6977 3.62808 12.1698 5.12181C11.9341 5.78858 11.2025 6.13807 10.5358 5.90239C9.86898 5.66671 9.51951 4.93515 9.75519 4.26839C10.6335 1.78344 13.0033 0 15.7929 0C18.5826 0 20.9524 1.78344 21.8308 4.26839C22.0664 4.93515 21.7169 5.66671 21.0502 5.90239C20.3833 6.13807 19.6518 5.78858 19.4161 5.12181C18.8882 3.62808 17.4635 2.56096 15.7929 2.56096Z"
                  fill="currentColor"
                />
                <path
                  d="M0 8.10861C0 7.40142 0.573297 6.82812 1.28048 6.82812H30.3049C31.0121 6.82812 31.5854 7.40142 31.5854 8.10861C31.5854 8.81579 31.0121 9.38909 30.3049 9.38909H1.28048C0.573297 9.38909 0 8.81579 0 8.10861Z"
                  fill="currentColor"
                />
                <path
                  d="M5.40387 12.2911C5.35683 11.5854 4.74667 11.0516 4.04106 11.0986C3.33543 11.1456 2.80154 11.7558 2.84859 12.4614L3.63984 24.3301C3.7858 26.5203 3.90371 28.2892 4.18024 29.6774C4.46775 31.1206 4.95676 32.3261 5.9668 33.271C6.97683 34.216 8.21215 34.6237 9.6713 34.8145C11.0748 34.9981 12.8478 34.9981 15.0427 34.9981H16.5431C18.738 34.9981 20.5109 34.9981 21.9144 34.8145C23.3735 34.6237 24.6089 34.216 25.6189 33.271C26.629 32.3261 27.118 31.1206 27.4055 29.6774C27.6819 28.2892 27.7999 26.5203 27.9458 24.3301L28.7372 12.4614C28.7841 11.7558 28.2503 11.1456 27.5446 11.0986C26.839 11.0516 26.2288 11.5854 26.1818 12.2911L25.3965 24.0699C25.2432 26.3712 25.1337 27.9723 24.8939 29.177C24.661 30.3457 24.3361 30.9642 23.8693 31.4009C23.4025 31.8375 22.7636 32.1207 21.5822 32.2753C20.3642 32.4345 18.7593 32.4371 16.4531 32.4371H15.1327C12.8264 32.4371 11.2215 32.4345 10.0035 32.2753C8.82202 32.1207 8.18321 31.8375 7.7164 31.4009C7.2496 30.9642 6.92465 30.3457 6.69186 29.177C6.45186 27.9723 6.34255 26.3712 6.18914 24.0699L5.40387 12.2911Z"
                  fill="currentColor"
                />
                <path
                  d="M11.3973 15.3717C12.101 15.3013 12.7284 15.8147 12.7989 16.5185L13.6526 25.055C13.7229 25.7586 13.2095 26.3862 12.5058 26.4566C11.8021 26.5269 11.1746 26.0135 11.1042 25.3098L10.2506 16.7732C10.1802 16.0696 10.6936 15.442 11.3973 15.3717Z"
                  fill="currentColor"
                />
                <path
                  d="M21.3362 16.7732C21.4065 16.0696 20.8931 15.442 20.1894 15.3717C19.4858 15.3013 18.8582 15.8147 18.7878 16.5185L17.9342 25.055C17.8638 25.7586 18.3772 26.3862 19.081 26.4566C19.7846 26.5269 20.412 26.0135 20.4825 25.3098L21.3362 16.7732Z"
                  fill="currentColor"
                />
              </svg>
            </div>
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
          </div>
        )}
      </div>
      {songs.length <= 0 ? (
        <div className="w-full h-full flex flex-col justify-center items-center text-gray-600 text-xl">
          {liked ? "No liked songs" : "No songs in playlist"}
        </div>
      ) : (
        <div className="flex flex-col gap-0">
          {songs.map((val, i) => (
            <div
              className={`${i % 2 == 0 ? "bg-bg100" : "bg-bg"} h-12 grid grid-cols-6 gap-4 px-5 hover:bg-bg200 duration-75`}
              onContextMenu={(e) => {
                e.preventDefault();
                setContextMenu({
                  visible: true,
                  x: e.clientX,
                  y: e.clientY,
                  musicId: val.id,
                  playlistId: playlistId,
                });
              }}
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
                      handlePlayerInfo("mode", "playlist");
                      handlePlayerInfo("id", playlistId);
                      const songIds = songs.map((song) => song.id);
                      handlePlayerInfo("queue", songIds);
                      handlePlayerInfo("current", songIds.indexOf(val.id));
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
      )}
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
              onClick={async () => {
                await window.musicAPI.addSongToPlaylist(tempSongs, playlistId);
                const song = await window.musicAPI.getAllSongsFromPlaylists();
                setSongsPerPlaylists(song);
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
      <div
        className={`${!deletionContext && "hidden"} absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] flex justify-center items-center`}
      >
        <div className="w-[50%] h-40 relative bg-bg200 rounded-xl flex flex-col">
          <div className="w-full h-full flex flex-col justify-center items-center gap-2">
            <h3 className="text-xl mt-1 select-none">Are You Sure?</h3>
            <div className="flex justify-center items-center gap-4">
              <button
                onClick={() => {
                  setDeletionContext(false);
                }}
                className="bg-green-500 text-accent-dark px-6 pt-0.5 rounded-xl flex gap-2 items-center border-2 border-green-800 hover:border-green-500 duration-75 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  await window.musicAPI.deletePlaylist(playlistId);
                  setIndividualPlaylist(-1);
                }}
                className="bg-red-500 text-accent-dark px-6 pt-0.5 rounded-xl flex gap-2 items-center border-2 border-red-800 hover:border-red-500 duration-75 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      {contextMenu.visible && (
        <div
          className="fixed bg-bg200 w-30 h-12 rounded-xl text-sm cursor-pointer flex items-center select-none z-20 overflow-hidden"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="hover:bg-bg300 w-full h-[80%] active:bg-bl400 flex justify-center items-center duration-75"
            onClick={async () => {
              await window.musicAPI.deleteSongFromPlaylist(
                contextMenu.playlistId,
                contextMenu.musicId,
              );
              const song = await window.musicAPI.getAllSongsFromPlaylists();
              setSongsPerPlaylists(song);
              setContextMenu((prev) => ({
                ...prev,
                visible: false,
                musicId: -1,
                playlistId: -1,
              }));
            }}
          >
            <p className="mt-1">Delete Song</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistCard;
