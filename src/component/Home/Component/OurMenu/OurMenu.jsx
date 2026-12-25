import SingleMenu from "./SingleMenu";
import SectionIntro from "../../../Shared/SectionIntro";
import { Link } from "react-router-dom";
import { useMenuData } from "../../../../hooks/useMenuData";
import Loading from "../../../Loading/Loading";

const OurMenu = () => {
  const [allFood, loading] = useMenuData();
  const highRatedItems = allFood.filter((item) => item.category === "popular");

  return (
    <div className="my-20 px-4">
      <SectionIntro title="From Our Menu" subtitle="Check it out" />

      {loading ? (
        <Loading fullScreen={false} text="Loading popular dishes..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mx-auto mt-10">
          {highRatedItems.map((item) => (
            <SingleMenu key={item._id} item={item} />
          ))}
        </div>
      )}

      <div className="text-center mt-6">
        <Link
          to="/our-menu"
          className="btn btn-outline font-inter font-medium rounded-lg text-lg border-0 border-b-4 border-gray-800 hover:bg-gray-900 hover:text-white uppercase px-8"
        >
          View Full Menu
        </Link>
      </div>
    </div>
  );
};

export default OurMenu;
