import { useEffect, useState } from "react";
import PlaylistCard from "../cards/PlaylistCard";

const Playlists = ({
  songData,
  playerInfo,
  playing,
  setPlaying,
  handlePlayerInfo,
  playlists,
  setPlaylists,
  songsPerPlaylists,
  setSongsPerPlaylists,
}) => {
  const [individualPlaylist, setIndividualPlaylist] = useState(-1);
  const [playlistName, setPlaylistName] = useState("");
  const [addPlaylistContext, setAddPlaylistContext] = useState(false);

  useEffect(() => {
    const ref = async () => {
      if (individualPlaylist == -1) {
        const playlists = await window.musicAPI.getAllPlaylists();
        setPlaylists(playlists);
      }
    };
    ref();
  }, [individualPlaylist, setPlaylists]);

  return (
    <div className="relative p-7 flex flex-col gap-4 w-full h-full">
      {individualPlaylist == -1 ? (
        <div className="flex flex-col gap-4 w-full h-full">
          <div className="w-full h-12 flex flex-row items-center justify-between">
            <h1 className="text-2xl font-bold select-none">Playlists</h1>
            <div
              className="group px-2 py-1 flex gap-2 items-center border-textgrey hover:border-accent border-4 rounded-3xl duration-75 cursor-pointer"
              onClick={() => setAddPlaylistContext(true)}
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
              <p className="text-text text-sm mt-1 group-hover:text-text select-none">
                Add Playlist
              </p>
            </div>
          </div>
          <div className="w-full h-max flex flex-wrap gap-2">
            <div
              className="w-32 h-48 hover:bg-hover duration-150 rounded-sm flex flex-col gap-2.5 items-center"
              onClick={() => setIndividualPlaylist(-5)}
            >
              <div className="w-25.5 h-25.5 bg-accent rounded-2xl mt-3 flex justify-center items-center">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 25 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.6734 2.66891L12.4 3.67156L13.1266 2.66891C14.3375 0.992969 16.2847 0 18.353 0C21.9131 0 24.8 2.88688 24.8 6.44703V6.57297C24.8 12.0077 18.0236 18.3191 14.4877 21.017C13.887 21.4723 13.1508 21.7 12.4 21.7C11.6492 21.7 10.9081 21.4772 10.3123 21.017C6.77641 18.3191 0 12.0077 0 6.57297V6.44703C0 2.88688 2.88688 0 6.44703 0C8.51531 0 10.4625 0.992969 11.6734 2.66891Z"
                    fill="#281100"
                  />
                </svg>
              </div>
              <div className="w-23">
                <p className="text-[19px] select-none">Liked</p>
                <p className="text-[14px] font-light select-none">
                  {songData.filter((song) => song.isFav == 1).length} songs
                </p>
              </div>
            </div>

            {playlists.map((val, i) => (
              <div
                className="w-32 h-48 hover:bg-hover duration-150 rounded-sm flex flex-col gap-2.5 items-center"
                onClick={() => setIndividualPlaylist(i)}
                key={i}
              >
                <div className="w-25.5 h-25.5 bg-accent rounded-2xl mt-3 flex justify-center items-center">
                  <svg
                    width="800px"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-14 text-accent-dark"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M2.25 6C2.25 5.58579 2.58579 5.25 3 5.25H21C21.4142 5.25 21.75 5.58579 21.75 6C21.75 6.41421 21.4142 6.75 21 6.75H3C2.58579 6.75 2.25 6.41421 2.25 6ZM2.25 10C2.25 9.58579 2.58579 9.25 3 9.25H21C21.4142 9.25 21.75 9.58579 21.75 10C21.75 10.4142 21.4142 10.75 21 10.75H3C2.58579 10.75 2.25 10.4142 2.25 10ZM2.25 14C2.25 13.5858 2.58579 13.25 3 13.25H11C11.4142 13.25 11.75 13.5858 11.75 14C11.75 14.4142 11.4142 14.75 11 14.75H3C2.58579 14.75 2.25 14.4142 2.25 14ZM2.25 18C2.25 17.5858 2.58579 17.25 3 17.25H11C11.4142 17.25 11.75 17.5858 11.75 18C11.75 18.4142 11.4142 18.75 11 18.75H3C2.58579 18.75 2.25 18.4142 2.25 18Z"
                      fill="currentColor"
                    />
                    <path
                      d="M18.875 14.1184C20.5288 15.0733 21.3558 15.5507 21.4772 16.2395C21.5076 16.4118 21.5076 16.5882 21.4772 16.7605C21.3558 17.4493 20.5288 17.9267 18.875 18.8816C17.2212 19.8364 16.3942 20.3138 15.737 20.0746C15.5725 20.0148 15.4199 19.9266 15.2858 19.8141C14.75 19.3645 14.75 18.4097 14.75 16.5C14.75 14.5903 14.75 13.6355 15.2858 13.1859C15.4199 13.0734 15.5725 12.9852 15.737 12.9254C16.3942 12.6862 17.2212 13.1636 18.875 14.1184Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="w-23">
                  <p className="text-[19px] w-full min-w-0 truncate select-none">
                    {val.name}
                  </p>
                  <p className="text-[14px] font-light select-none">
                    {songsPerPlaylists[i].length} songs
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : individualPlaylist == -5 ? (
        <PlaylistCard
          songs={songData.filter((song) => song.isFav == 1)}
          playing={playing}
          setPlaying={setPlaying}
          playerInfo={playerInfo}
          handlePlayerInfo={handlePlayerInfo}
          setIndividualPlaylist={setIndividualPlaylist}
          name={"Liked"}
          liked={true}
          songData={songData}
        />
      ) : (
        <PlaylistCard
          songs={songData.filter((song) =>
            songsPerPlaylists[individualPlaylist]?.includes(song.id),
          )}
          playing={playing}
          setPlaying={setPlaying}
          playerInfo={playerInfo}
          setSongsPerPlaylists={setSongsPerPlaylists}
          handlePlayerInfo={handlePlayerInfo}
          setIndividualPlaylist={setIndividualPlaylist}
          name={playlists[individualPlaylist]?.name}
          songData={songData}
          liked={false}
          playlistId={playlists[individualPlaylist].id}
        />
      )}
      <div
        className={`${!addPlaylistContext && "hidden"} absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] flex justify-center items-center`}
      >
        <div className="w-[35%] h-[40%] bg-bg200 rounded-xl flex flex-col justify-center">
          <div className="relative w-full h-full rounded-xl flex flex-col justify-center items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="w-7 absolute top-1 right-2 text-textgrey hover:text-white duration-75 cursor-pointer active:text-textgrey"
              onClick={() => {
                setAddPlaylistContext(false);
                setPlaylistName("");
              }}
            >
              <path
                fill="currentColor"
                d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"
              />
            </svg>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                window.musicAPI.addPlaylist(playlistName);
                const playlist = await window.musicAPI.getAllPlaylists();
                const songs = await window.musicAPI.getAllSongsFromPlaylists();
                setPlaylists(playlist);
                setSongsPerPlaylists(songs);

                setPlaylistName("");
                setAddPlaylistContext(false);
              }}
              className="w-full h-full flex flex-col items-center justify-center gap-3"
            >
              <h1 className="text-2xl select-none">New Playlist</h1>
              <input
                type="text"
                name=""
                id=""
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
                placeholder="Playlist name"
                className="border-2 border-textgrey rounded-xl pt-1 px-2"
              />
              <button
                type="submit"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
                disabled={!playlistName.trim()}
                className="bg-accent text-accent-dark px-3 pb-1 pt-1.5 rounded-2xl border-2 border-accent-dark hover:border-accent duration-75"
              >
                + Add Playlist
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playlists;
