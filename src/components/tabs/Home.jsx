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
      <div className="mb-8 flex gap-3 overflow-x-auto pb-3">
        {playlists.map((val, i) => (
          <HomePlaylistCard name={val.name} key={i} />
        ))}
      </div>
      <div className="flex">
        <h1 className="text-2xl font-bold select-none">All Songs</h1>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 justify-center">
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
    </div>
  );
};

export default Home;
