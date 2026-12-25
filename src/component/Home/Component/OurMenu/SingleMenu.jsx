const SingleMenu = ({ item }) => {
  return (
    <div className="flex items-start gap-4 mb-6">
      <img
        className="rounded-[0px_200px_200px_200px] w-24 h-20 sm:w-28 sm:h-24 object-cover shrink-0 shadow-sm"
        src={item?.image}
        alt={item?.name}
        loading="lazy"
      />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline gap-3 mb-1 border-b border-dashed border-gray-300 pb-1">
          <h3 className="font-main text-base sm:text-xl uppercase text-gray-800 truncate">
            {item?.name}
          </h3>
          <p className="font-inter font-semibold text-[#BB8506] text-base sm:text-xl shrink-0">
            ${parseFloat(item?.price || 0).toFixed(2)}
          </p>
        </div>
        <p className="font-inter text-sm sm:text-base text-[#737373] leading-relaxed">
          {item?.recipe}
        </p>
      </div>
    </div>
  );
};

export default SingleMenu;
