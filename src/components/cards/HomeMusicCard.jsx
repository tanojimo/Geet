const HomeMusicCard = ({
  data,
  playerInfo,
  handlePlayerInfo,
  playing,
  setPlaying,
  index,
}) => {
  return (
    <div
      style={
        data.cover ? { backgroundImage: `url("${data.cover}")` } : undefined
      }
      className="relative w-full h-38 rounded-2xl bg-cover bg-center select-none"
    >
      <div className="absolute inset-0 bg-black/30 rounded-2xl"></div>
      <div className="relative z-10 h-full grid grid-rows-2">
        <div className="row-span-1"></div>
        <div className="row-span-1 grid grid-cols-6 items-end px-3 pb-3">
          <div className="flex flex-col col-span-5">
            <p className="text-xl font-bold truncate select-none">
              {data.title}
            </p>
            <p className="text-sm select-none truncate">
              {data.artists.join(", ")}
            </p>
          </div>
          <div className="flex justify-center w-full">
            <div
              className="w-7 h-7 bg-text rounded-full flex justify-center items-center mb-2"
              onClick={() => {
                handlePlayerInfo("musicId", data.id);
                handlePlayerInfo("currentDuration", 0);
                handlePlayerInfo("mode", "home");
                handlePlayerInfo("id", null);
                handlePlayerInfo("queue", null);
                handlePlayerInfo("current", index);
                setPlaying(true);
              }}
            >
              <img
                src={
                  playerInfo.musicId == data.id && playing
                    ? `${import.meta.env.BASE_URL}/pause.svg`
                    : `${import.meta.env.BASE_URL}/play.svg`
                }
                alt="play"
                className={`${playerInfo.musicId == data.id && playing ? "w-2" : "w-2.5 ml-0.5"} bg-transparent select-none`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeMusicCard;
