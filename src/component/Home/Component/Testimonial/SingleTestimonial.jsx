import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Autoplay } from "swiper/modules";
import { Rating } from "@smastrom/react-rating";

import "@smastrom/react-rating/style.css";

import cotetion from "../../../../assets/assets/cotetion.png";

const SingleTestimonial = ({ testimonials }) => {
  return (
    <div>
      <Swiper
        navigation={true}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[Navigation, Autoplay]}
        className="mySwiper"
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial._id}>
            <div className="p-8  rounded-lg text-center font-inter">
              <div className="flex justify-center mb-4 items-center">
                <Rating
                  style={{ maxWidth: 180 }}
                  value={testimonial?.rating}
                  readOnly
                />
              </div>
              <img
                className="mx-auto mb-4"
                src={cotetion}
                alt="Quotation Mark"
              />
              <p className="mb-4 text-base sm:text-lg md:text-xl w-full sm:w-4/5 md:w-3/5 mx-auto">
                "{testimonial?.details}"
              </p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-main font-medium uppercase text-[#CD9003]">
                {testimonial?.name}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SingleTestimonial;
