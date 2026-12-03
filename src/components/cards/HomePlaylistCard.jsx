const HomePlaylistCard = ({ name }) => {
  return (
    <div className="flex shrink-0 gap-3 items-center bg-bg200 w-60 rounded-lg p-2">
      <img src="/cover.jpg" alt="" className="w-12 rounded-lg select-none" />
      <h2 className="text-lg select-none truncate">{name}</h2>
    </div>
  );
};

export default HomePlaylistCard;
