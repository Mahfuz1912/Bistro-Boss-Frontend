import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

import img1 from "../../../../assets/assets/home/slide1.jpg";
import img2 from "../../../../assets/assets/home/slide2.jpg";
import img3 from "../../../../assets/assets/home/slide3.jpg";
import img4 from "../../../../assets/assets/home/slide4.jpg";
import img5 from "../../../../assets/assets/home/slide5.jpg";

const slides = [
  { img: img1, label: "Salad", category: "salad" },
  { img: img2, label: "Pizza", category: "pizza" },
  { img: img3, label: "Soups", category: "soup" },
  { img: img4, label: "Dessert", category: "dessert" },
  { img: img5, label: "Drinks", category: "drinks" },
];

const Category = () => {
  return (
    <div className="my-14 px-4">
      <Swiper
        slidesPerView={1.3}
        spaceBetween={16}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 3, spaceBetween: 24 },
          1024: { slidesPerView: 4, spaceBetween: 28 },
        }}
        modules={[Pagination]}
        className="mySwiper pb-12"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.category}>
            <Link
              to={`/our-shop/${slide.category}`}
              className="block relative overflow-hidden group rounded-sm"
            >
              <img
                className="h-[340px] sm:h-[400px] lg:h-[430px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={slide.img}
                alt={slide.label}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-2xl sm:text-3xl text-white font-main uppercase tracking-wider drop-shadow-lg">
                {slide.label}
              </p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Category;
