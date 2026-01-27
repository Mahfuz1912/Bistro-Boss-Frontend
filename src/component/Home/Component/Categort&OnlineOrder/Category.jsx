import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";

import img1 from "../../../../assets/assets/home/slide1.jpg";
import img2 from "../../../../assets/assets/home/slide2.jpg";
import img3 from "../../../../assets/assets/home/slide3.jpg";
import img4 from "../../../../assets/assets/home/slide4.jpg";
import img5 from "../../../../assets/assets/home/slide5.jpg";
const Category = () => {
  return (
    <div className="my-20">
      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper pb-10"
      >
<SwiperSlide className="relative">
  <img
    className="h-[450px] w-full object-cover"
    src={img1}
    alt="Slide 1"
  />
  <p className="absolute bottom-10 left-10 text-3xl text-white font-main drop-shadow-lg">
    SALAD
  </p>
</SwiperSlide>

        <SwiperSlide className="relative">
          <img
            className="h-[450px] w-full object-cover"
            src={img2}
            alt="Slide 2"
          />
          <p className="absolute bottom-10 left-10 text-3xl text-white font-main drop-shadow-lg">
            PIZZA
          </p>
        </SwiperSlide>
        <SwiperSlide className="relative">
          <img
            className="h-[450px] w-full object-cover"
            src={img3}
            alt="Slide 3"
          />
            <p className="absolute bottom-10 left-10 text-3xl text-white font-main drop-shadow-lg">SOUPS</p>
        </SwiperSlide>
        <SwiperSlide className="relative">
          <img
            className="h-[450px] w-full object-cover"
            src={img4}
            alt="Slide 4"
          />
            <p className="absolute bottom-10 left-10 text-3xl text-white font-main drop-shadow-lg">DESSERT</p>
        </SwiperSlide>
        <SwiperSlide className="relative">
          <img
            className="h-[450px] w-full object-cover"
            src={img5}
            alt="Slide 5"
          />
            <p className="absolute bottom-10 left-10 text-3xl text-white font-main drop-shadow-lg">DRINKS</p>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Category;
