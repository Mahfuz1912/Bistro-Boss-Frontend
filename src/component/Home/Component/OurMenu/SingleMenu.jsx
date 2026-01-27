const SingleMenu = ({ item }) => {
  return (
    <div className="group flex items-start gap-5 p-4 rounded-xl transition-all duration-300 hover:bg-amber-50/50 hover:shadow-md">
      {/* Image */}
      <div className="flex-shrink-0">
        <img
          className="rounded-[0px_200px_200px_200px] w-28 h-24 object-cover shadow-md group-hover:shadow-lg transition-shadow duration-300"
          src={item?.image}
          alt={item?.name}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-2">
          <h3 className="font-main text-lg uppercase truncate">{item?.name}</h3>
          <span className="flex-1 border-b-2 border-dotted border-gray-300 mx-2"></span>
          <span className="font-inter font-bold text-amber-600 text-lg whitespace-nowrap">
            ${item?.price}
          </span>
        </div>
        <p className="font-inter text-gray-500 text-sm leading-relaxed line-clamp-2">
          {item?.recipe}
        </p>
      </div>
    </div>
  );
};

export default SingleMenu;
