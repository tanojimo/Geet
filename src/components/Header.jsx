const Header = ({ current, setCurrent }) => {
  const buttons = ["Home", "Playlists", "Folders"];

  return (
    <div className="[app-region:drag] flex items-center justify-between pl-3 w-full h-12">
      <div className="flex items-center gap-3">
        <div className=" bg-accent rounded-lg w-10 h-10 flex justify-center items-center">
          <svg
            width="182"
            viewBox="0 0 182 164"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-6"
          >
            <path
              d="M126.002 27.5023L173.502 8.50232M126.002 27.5023V141.502M126.002 27.5023L67.2523 51.0023M8.50226 74.5023L67.2523 51.0023M67.2523 51.0023V155.002"
              stroke-width="23"
              stroke-linecap="round"
              stroke="#281100"
            />
          </svg>
        </div>
        <h1 className="text-2xl mt-1.5 select-none">Geet</h1>
      </div>
      <div className="flex justify-center items-center text-[22px] [app-region:no-drag]">
        {buttons.map((val, i) => (
          <div
            className={`h-15 flex justify-center flex-col hover:bg-hover duration-300 cursor-pointer ${
              i == current ? "bg-hover" : "bg-transparent"
            }`}
            onClick={() => setCurrent(i)}
            key={val}
          >
            <p className="mt-4 px-5 text-xl/tight select-none">{val}</p>
            <div
              className={`w-full h-1 mt-1.5 rounded-3xl ${
                i == current ? "bg-accent" : "bg-transparent"
              }`}
              key={val}
            ></div>
          </div>
        ))}
      </div>
      <div className="h-full flex items-center justify-center [app-region:no-drag]">
        <div
          className="hover:bg-hover h-full w-15 flex justify-center items-center duration-75"
          onClick={() => window.windowControls?.minimize()}
        >
          <div className="bg-textgrey w-4 h-0.5 rounded-full"></div>
        </div>
        <div
          className="hover:bg-hover h-full w-15 flex justify-center items-center duration-75"
          onClick={window.windowControls?.toggleMaximize}
        >
          <img
            className="w-4 mb-0.5 select-none"
            src={`${import.meta.env.BASE_URL}/resize.svg`}
            alt="None"
          />
        </div>
        <div
          className="hover:bg-hover h-full w-15 flex justify-center items-center duration-75"
          onClick={window.windowControls?.close}
        >
          <img
            className="w-6 mb-0.5 select-none"
            src={`${import.meta.env.BASE_URL}/cross.svg`}
            alt="None"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
