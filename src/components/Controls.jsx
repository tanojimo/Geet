import { useEffect, useState } from "react";

const Controls = ({
  handlePlayerInfo,
  playerInfo,
  setSongData,
  songData,
  playing,
  setPlaying,
  audioRef,
  handleBackward,
  handleForward,
  repeatOne,
  repeatFull,
  currentQueue,
}) => {
  const [index, setIndex] = useState(null);
  const [playback, setPlayback] = useState(0);
  const [totalDuration, setTotalDuration] = useState(["00", "00"]);
  const [currentDuration, setCurrentDuration] = useState([0, 0]);
  const [isDragging, setIsDragging] = useState(false);
  useEffect(() => {
    const ref = () => {
      const i = songData.findIndex((song) => song.id === playerInfo.musicId);
      setIndex(i);

      if (!songData[i]) {
        return;
      }
      const duration = Math.floor(songData[i]?.duration);
      setTotalDuration([Math.floor(duration / 60), duration % 60]);
    };

    ref();
    if (playerInfo.musicId) {
      audioRef.current.src = `app://music/${playerInfo.musicId}`;
    }
  }, [playerInfo.musicId, audioRef]);

  useEffect(() => {
    if (playing) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [playing, playerInfo.musicId, audioRef]);

  useEffect(() => {
    const audio = audioRef.current;
    const changeProgress = () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
      }
      const currentTime = Math.floor(audio.currentTime);
      setCurrentDuration([Math.floor(currentTime / 60), currentTime % 60]);
      handlePlayerInfo("currentDuration", currentTime);

      if (!isDragging) {
        setPlayback((currentTime / Math.floor(audio.duration)) * 100);
      }
    };
    const handleEnded = () => {
      const i = playerInfo.current;
      if (playerInfo.repeat == 2) {
        repeatOne();
      } else if (playerInfo.repeat == 1) {
        if (i + 1 < currentQueue.length) {
          handleForward(i);
        } else {
          repeatFull();
        }
      } else {
        handleForward(i);
      }
    };
    audio.addEventListener("timeupdate", changeProgress);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("timeupdate", changeProgress);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [
    isDragging,
    audioRef,
    handlePlayerInfo,
    playerInfo.repeat,
    playerInfo.current,
    currentQueue,
  ]);

  return (
    <div className="h-23 shrink-0 bg-bg100 grid grid-cols-7 px-2">
      <div className="col-span-2 flex items-center gap-3">
        <img
          src={
            songData[index]?.cover || `${import.meta.env.BASE_URL}/cover.jpg`
          }
          alt="cover"
          className="w-18 h-18 rounded-xl select-none"
        />
        <div>
          <p className="text-xl/6 font-bold mt-1.5 select-none">
            {songData[index]?.title || "Unknown Song"}
          </p>
          <p className="text-sm text-gray-300 select-none">
            {songData[index]?.artists.join(", ") || "Unknown Artist"}
          </p>
        </div>
      </div>
      <div className="col-span-3 flex-col flex justify-center items-center gap-1">
        <div className="grid grid-cols-7 flex-row gap-4">
          <div className="col-span-3 flex flex-row items-center gap-6 justify-end">
            {/* Liked */}
            <div
              className="group"
              onClick={async () => {
                await window.musicAPI.setIsFav(index + 1);
                const data = await window.musicAPI.songData();
                setSongData(data);
              }}
            >
              {songData[index]?.isFav == 1 ? (
                <svg
                  width="20"
                  height="18"
                  viewBox="0 0 20 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clip-path="url(#clip0_2237_2)">
                    <path
                      d="M10 18L1.57733 9.39384C0.560222 8.35457 0 6.97266 0 5.50266C0 4.03287 0.560222 2.65097 1.57756 1.6117C2.59467 0.572427 3.94711 0 5.38556 0C6.824 0 8.17645 0.572427 9.19378 1.6117L10 2.43571L10.8067 1.6117C11.8236 0.572427 13.176 0 14.6147 0C16.0533 0 17.4058 0.572427 18.4227 1.61192C19.4398 2.65097 20 4.03287 20 5.50266C20 6.97266 19.4398 8.35457 18.4224 9.39361L10 18Z"
                      fill="#ffffff"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_2237_2">
                      <rect width="20" height="18" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              ) : (
                <svg
                  width="20"
                  viewBox="0 0 20 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-textgrey group-hover:text-text duration-75"
                >
                  <path
                    d="M10 18L1.57733 9.39384C0.560222 8.35457 0 6.97266 0 5.50266C0 4.03287 0.560222 2.65097 1.57756 1.6117C2.59467 0.572427 3.94711 0 5.38556 0C6.824 0 8.17645 0.572427 9.19378 1.6117L10 2.43571L10.8067 1.6117C11.8236 0.572427 13.176 0 14.6147 0C16.0533 0 17.4058 0.572427 18.4227 1.61192C19.4398 2.65097 20 4.03287 20 5.50266C20 6.97266 19.4398 8.35457 18.4224 9.39361L10 18ZM5.38533 1.81651C4.42178 1.81651 3.51578 2.19979 2.83444 2.89619C2.15311 3.59237 1.77778 4.51811 1.77778 5.50266C1.77778 6.4872 2.15311 7.41317 2.83444 8.10912L10 15.4308L17.1653 8.10934C17.8471 7.41317 18.2222 6.48743 18.2222 5.50266C18.2222 4.51811 17.8471 3.59237 17.1656 2.89619C16.4842 2.20002 15.578 1.81651 14.6147 1.81651C13.6513 1.81651 12.7451 2.19979 12.0638 2.89619L10 5.00471L7.93644 2.89619C7.25489 2.20002 6.34911 1.81651 5.38533 1.81651Z"
                    fill="currentColor"
                  />
                </svg>
              )}
            </div>
            {/* Shuffle */}
            <div className="group relative">
              <svg
                width="20"
                viewBox="0 0 55 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${playerInfo.shuffle ? "text-text" : "text-textgrey"} group-hover:text-text duration-75`}
                onClick={() => {
                  if (!playerInfo.shuffle) {
                    handlePlayerInfo("shuffle", true);
                  } else {
                    handlePlayerInfo("shuffle", false);
                  }
                }}
              >
                <path
                  d="M3.30359 35.0179H10.5324C14.2458 35.0179 17.6869 33.0696 19.5974 29.8854L29.2956 13.7218C31.2061 10.5376 34.6471 8.5893 38.3606 8.5893H50.875M45.5893 13.875L50.875 8.5893L45.5893 3.30359"
                  strokeWidth="6.60714"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="M3.30359 8.58936H10.5324C13.4253 8.58936 16.153 9.77182 18.1204 11.7999M50.875 35.0179H38.3606C35.4677 35.0179 32.74 33.8355 30.7724 31.8074M45.5893 29.7322L50.875 35.0179L45.5893 40.3036"
                  strokeWidth="6.60714"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
              </svg>
              <div
                className={`absolute ${!playerInfo.shuffle && "hidden"} bg-text w-1 h-1 rounded-full top-[120%] left-1/2 transform-[translate(-50%,0%)] duration-75`}
              ></div>
            </div>
            {/* Backward */}
            <div
              className="group"
              onClick={() => {
                handleBackward();
              }}
            >
              <svg
                width="14"
                viewBox="0 0 33 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-textgrey group-hover:text-text duration-75"
              >
                <path
                  d="M28.413 6.65055L11.1571 19.1611C10.5949 19.5687 10.609 20.4111 11.1846 20.7996L28.4405 32.4474C29.1047 32.8957 30 32.4198 30 31.6185V7.46016C30 6.64356 29.0742 6.17123 28.413 6.65055Z"
                  fill="currentColor"
                />
                <path
                  d="M3 3V35M11.1571 19.1611L28.413 6.65055C29.0742 6.17123 30 6.64356 30 7.46016V31.6185C30 32.4198 29.1047 32.8957 28.4405 32.4474L11.1846 20.7996C10.609 20.4111 10.5949 19.5687 11.1571 19.1611Z"
                  strokeWidth="6"
                  strokeLinecap="round"
                  stroke="currentColor"
                />
              </svg>
            </div>
          </div>
          <div
            className="col-span-1 w-9 h-9 mx-3 bg-accent rounded-full flex justify-center items-center"
            onClick={async () => {
              if (!playing) {
                setPlaying(true);
              } else {
                setPlaying(false);
              }
            }}
          >
            {playing ? (
              <svg
                width="14"
                viewBox="0 0 28 43"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-px text-accent-lightDark"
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
                width="18"
                viewBox="0 0 39 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 mt-px text-accent-lightDark"
              >
                <path
                  d="M5.4575 0.452336C4.31438 -0.174539 2.93156 -0.146883 1.80688 0.516867C0.682188 1.18062 0 2.38827 0 3.68812V37.6131C0 38.913 0.691407 40.1206 1.80688 40.7844C2.92234 41.4481 4.31438 41.4758 5.4575 40.8489L36.4325 23.8864C37.6125 23.2411 38.35 21.9966 38.35 20.6506C38.35 19.3047 37.6125 18.0601 36.4325 17.4148L5.4575 0.452336Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </div>
          <div className="col-span-3 flex items-center gap-6 justify-baseline">
            {/* Forward */}
            <div
              className="group -scale-x-100"
              onClick={() => {
                const i = playerInfo.current;
                handleForward(i);
              }}
            >
              <svg
                width="14"
                viewBox="0 0 33 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-textgrey group-hover:text-text duration-75"
              >
                <path
                  d="M28.413 6.65055L11.1571 19.1611C10.5949 19.5687 10.609 20.4111 11.1846 20.7996L28.4405 32.4474C29.1047 32.8957 30 32.4198 30 31.6185V7.46016C30 6.64356 29.0742 6.17123 28.413 6.65055Z"
                  fill="currentColor"
                />
                <path
                  d="M3 3V35M11.1571 19.1611L28.413 6.65055C29.0742 6.17123 30 6.64356 30 7.46016V31.6185C30 32.4198 29.1047 32.8957 28.4405 32.4474L11.1846 20.7996C10.609 20.4111 10.5949 19.5687 11.1571 19.1611Z"
                  strokeWidth="6"
                  strokeLinecap="round"
                  stroke="currentColor"
                />
              </svg>
            </div>
            {/* Repeat */}
            <div className="group relative">
              {playerInfo.repeat == 2 ? (
                <svg
                  width="18"
                  viewBox="0 0 54 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`${playerInfo.repeat ? "text-text" : "text-textgrey"} group-hover:text-text duration-75`}
                  onClick={() => {
                    handlePlayerInfo("repeat", 0);
                  }}
                >
                  <path
                    d="M24.5001 17.15L31.8501 9.79995L24.5001 2.44995M31.8501 9.79995H14.2101H14.2101C10.0937 9.79995 8.03548 9.79995 6.46325 10.6011C5.08025 11.3057 3.95584 12.4301 3.25117 13.8131C2.45007 15.3854 2.45007 17.4436 2.45007 21.56V35.5249C2.45007 36.6627 2.45007 37.2316 2.51296 37.7094C2.94718 41.0076 5.54251 43.6028 8.8407 44.037C9.3183 44.0999 9.88718 44.0999 11.0249 44.0999H11.0251M22.0501 44.0999H39.6901H39.6901C43.8066 44.0999 45.8646 44.0999 47.437 43.2988C48.82 42.5942 49.9443 41.4699 50.6489 40.0868C51.4501 38.5144 51.4501 36.4565 51.4501 32.34V32.34M29.4001 36.75L22.0501 44.0999L29.4001 51.45"
                    strokeWidth="4.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="currentColor"
                  />
                  <path
                    d="M45.4501 26.45V9.92117C45.4501 9.81317 45.3115 9.78564 45.2734 9.88668C44.7147 11.3645 44.1663 13.4104 39.4501 15.95"
                    strokeWidth="3"
                    strokeLinecap="round"
                    stroke="currentColor"
                  />
                </svg>
              ) : (
                <svg
                  width="18"
                  viewBox="0 0 54 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`${playerInfo.repeat ? "text-text" : "text-textgrey"} group-hover:text-text duration-75`}
                  onClick={() => {
                    if (playerInfo.repeat == 0) {
                      handlePlayerInfo("repeat", 1);
                    } else {
                      handlePlayerInfo("repeat", 2);
                    }
                  }}
                >
                  <path
                    d="M24.5001 17.15L31.8501 9.80001L24.5001 2.45001M31.8501 9.80001H14.2101C10.0937 9.80001 8.03549 9.80001 6.46325 10.6011C5.08025 11.3058 3.95584 12.4302 3.25117 13.8132C2.45007 15.3854 2.45007 17.4436 2.45007 21.56V35.525C2.45007 36.6628 2.45007 37.2317 2.51296 37.7094C2.94718 41.0076 5.54251 43.6029 8.8407 44.037C9.31833 44.1 9.88724 44.1 11.0251 44.1M22.0501 44.1H39.6901C43.8066 44.1 45.8646 44.1 47.437 43.2989C48.82 42.5942 49.9443 41.4699 50.6489 40.0869C51.4501 38.5145 51.4501 36.4565 51.4501 32.34V18.375C51.4501 17.2372 51.4501 16.6683 51.3871 16.1906C50.953 12.8925 48.3577 10.2971 45.0595 9.8629C44.5817 9.80001 44.0129 9.80001 42.8751 9.80001M29.4001 36.75L22.0501 44.1L29.4001 51.45"
                    stroke="currentColor"
                    strokeWidth="4.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <div
                className={`absolute ${playerInfo.repeat == 0 && "hidden"} bg-text w-1 h-1 rounded-full top-[120%] left-1/2 transform-[translate(-50%,0%)] duration-75`}
              ></div>
            </div>
            {/* Lyrics */}
            <div className="group">
              <svg
                width="17"
                viewBox="0 0 56 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-textgrey group-hover:text-text duration-75"
              >
                <path
                  d="M3.08334 40.0833H33.9167M3.08334 27.75H52.4167M3.08334 15.4166H33.9167M3.08334 3.08331H52.4167"
                  stroke="currentColor"
                  strokeWidth="6.16667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-3">
          <p className="select-none">{`${String(currentDuration[0]).padStart(2, "0")}:${String(currentDuration[1]).padStart(2, "0")}`}</p>
          <input
            type="range"
            min={0}
            max={100}
            value={playback}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setIsDragging(true);
            }}
            onChange={(e) => {
              setPlayback(Number(e.target.value));
            }}
            onPointerUp={(e) => {
              const audio = audioRef.current;
              const newPlayback = Number(e.currentTarget.value);

              if (Number.isFinite(audio.duration) && audio.duration > 0) {
                const newTime = (newPlayback / 100) * audio.duration;
                audio.currentTime = newTime;
                handlePlayerInfo("currentDuration", newTime);

                setCurrentDuration([
                  Math.floor(newTime / 60),
                  Math.floor(newTime % 60),
                ]);

                setPlayback(newPlayback);
              }
              setIsDragging(false);
            }}
            onPointerCancel={() => {
              setIsDragging(false);
            }}
            className="playbackSlider"
            style={{
              "--value": `${playback}%`,
              "--multiplier": playback,
            }}
          />
          <p className="select-none">{`${String(totalDuration[0]).padStart(2, "0")}:${String(totalDuration[1]).padStart(2, "0")}`}</p>
        </div>
      </div>
      <div className="col-span-2 flex justify-end items-center">
        <img
          src={`${import.meta.env.BASE_URL}/volume.svg`}
          alt="volume slider"
          className="w-5 mr-3"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={playerInfo.volume}
          onChange={(e) => {
            handlePlayerInfo("volume", e.target.value);
            audioRef.current.volume = e.target.value / 100;
          }}
          className="volumeSlider"
          style={{
            "--value": `${playerInfo.volume}%`,
          }}
        />
      </div>
    </div>
  );
};

export default Controls;
