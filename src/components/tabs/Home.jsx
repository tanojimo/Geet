// import { parse } from "node:path";
import HomeMusicCard from "../cards/HomeMusicCard";
import HomePlaylistCard from "../cards/HomePlaylistCard";

const Home = ({
  songData,
  playerInfo,
  handlePlayerInfo,
  playing,
  setPlaying,
  playlists,
}) => {
  return (
    <div className="p-7 flex flex-col gap-4">
      <h1 className="text-2xl font-bold select-none">Saved Playlists</h1>
      {playlists.length <= 0 ? (
        <div className="w-full h-30 flex flex-col justify-center items-center text-gray-600 text-xl">
          No playlist found
        </div>
      ) : (
        <div className="mb-8 flex gap-3 overflow-x-auto pb-3">
          {playlists.map((val, i) => (
            <HomePlaylistCard name={val.name} key={i} />
          ))}
        </div>
      )}
      <div className="flex">
        <h1 className="text-2xl font-bold select-none">All Songs</h1>
      </div>
      {songData.length <= 0 ? (
        <div className="w-full h-full flex flex-col justify-center items-center text-gray-600">
          <p className="text-2xl">No songs found</p>
          <p className="text-sm">Add a music folder from the Folders tab</p>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 justify-center w-full h-full">
          {songData.map((val, i) => (
            <HomeMusicCard
              key={i}
              data={val}
              playerInfo={playerInfo}
              handlePlayerInfo={handlePlayerInfo}
              playing={playing}
              setPlaying={setPlaying}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
