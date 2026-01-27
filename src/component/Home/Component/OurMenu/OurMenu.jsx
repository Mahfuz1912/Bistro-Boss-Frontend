import SingleMenu from "./SingleMenu";
import SectionIntro from "../../../Shared/SectionIntro";
import { Link } from "react-router-dom";
import { useMenuData } from "../../../../hooks/useMenuData";

const OurMenu = () => {
  const [allFood] = useMenuData();
  const highRatedItems = allFood.filter((item) => item.type === "popular");

  return (
    <section className="py-20 px-2 sm:px-4 md:px-6 lg:px-8">
      <SectionIntro title="Check it out" subtitle="From Our Menu" />

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-x-12 gap-y-6">
          {highRatedItems.map((item) => (
            <SingleMenu key={item._id} item={item} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link to="/our-menu">
            <button className="group relative px-8 py-3 font-inter font-semibold text-lg uppercase tracking-wider border-2 border-gray-800 text-gray-800 bg-transparent overflow-hidden transition-all duration-300 hover:text-white hover:border-amber-600">
              <span className="absolute inset-0 bg-linear-to-r from-amber-500 to-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              <span className="relative">View Full Menu</span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurMenu;
