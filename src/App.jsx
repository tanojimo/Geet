import Controls from "./components/Controls";
import Header from "./components/Header";
import Main from "./components/Main";
import { useEffect, useRef, useState } from "react";

const App = () => {
  const audioRef = useRef(new Audio());

  const [current, setCurrent] = useState(0);
  const [currentQueue, setCurrentQueue] = useState([]);
  const [songData, setSongData] = useState([]);

  const [playing, setPlaying] = useState(false);
  const [playerInfo, setPlayerInfo] = useState({
    musicId: null,
    shuffle: false,
    repeat: 0,
    currentDuration: 0,
    volume: 0,
    queue: [],
  });

  const handlePlayerInfo = (infoName, info) => {
    setPlayerInfo((prev) => {
      const update = { ...prev, [infoName]: info };
      window.musicAPI.setPlayerInfo(update);
      // window.musicAPI.setPlayerInfo({
      //   musicId: null,
      //   shuffle: false,
      //   repeat: 0,
      //   currentDuration: 0,
      //   volume: 0,
      //   queue: [],
      // });

      return update;
    });
  };

  const handleBackward = () => {
    const index = playerInfo.current;
    let musicId;
    if (index - 1 >= 0) {
      musicId = currentQueue[index - 1].id;
      handlePlayerInfo("musicId", musicId);
      handlePlayerInfo("current", index - 1);
      handlePlayerInfo("currentDuration", 0);
      setPlaying(true);
    }
  };

  const handleForward = () => {
    const index = playerInfo.current;
    let musicId;
    if (index + 1 < currentQueue.length) {
      musicId = currentQueue[index + 1].id;
      handlePlayerInfo("musicId", musicId);
      handlePlayerInfo("current", index + 1);
      handlePlayerInfo("currentDuration", 0);
      setPlaying(true);
    }
  };

  useEffect(() => {
    const ref = async () => {
      const info = await window.musicAPI.getPlayerInfo();
      const data = await window.musicAPI.songData();
      setPlayerInfo(info);
      setSongData(data);
    };
    ref();
  }, []);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header current={current} setCurrent={setCurrent} />
      <Main
        current={current}
        playerInfo={playerInfo}
        handlePlayerInfo={handlePlayerInfo}
        songData={songData}
        setSongData={setSongData}
        playing={playing}
        setPlaying={setPlaying}
        currentQueue={currentQueue}
        setCurrentQueue={setCurrentQueue}
      />
      <Controls
        playerInfo={playerInfo}
        handlePlayerInfo={handlePlayerInfo}
        setSongData={setSongData}
        songData={songData}
        playing={playing}
        setPlaying={setPlaying}
        audioRef={audioRef}
        handleBackward={handleBackward}
        handleForward={handleForward}
      />
    </div>
  );
};

export default App;
