import Banner from "./Component/Banner";
import OnlineOrder from "./Component/Categort&OnlineOrder/OnlineOrder";
import BitroBossInfo from "./Component/BitroBossInfo";
import OurMenu from "./Component/OurMenu/OurMenu";
import CallUs from "./Component/CallUs";
import ChefRecomend from "./Component/ChefRecomends/ChefRecomend";
import Testimonial from "./Component/Testimonial/Testimonial";
import PrallaxBg from "./Component/Fecture/PrallaxBg";
import { Helmet } from "react-helmet-async";

const Home = () => {
  return (
    <div className="min-h-screen bg-white max-w-7xl mx-auto">
      <Helmet>
        <title>Home | Bistro Boss Restaurant</title>
      </Helmet>


      <Banner />

      <OnlineOrder />

      <BitroBossInfo />

      <OurMenu />

      <CallUs />

      <ChefRecomend />

      <PrallaxBg />

      <Testimonial />
    </div>
  );
};

export default Home;
