import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

import img1 from "../../../assets/assets/home/01.webp";
import img2 from "../../../assets/assets/home/02.webp";
import img3 from "../../../assets/assets/home/03.webp";
import img4 from "../../../assets/assets/home/04.webp";
import img5 from "../../../assets/assets/home/05.webp";
import img6 from "../../../assets/assets/home/06.webp";

const slides = [
  { src: img1, alt: "Signature gourmet dish served fresh at Nawab's Bistro" },
  { src: img2, alt: "Wood-fired specialty entree plated by our chefs" },
  { src: img3, alt: "Artisan dessert selection from the Nawab's Bistro kitchen" },
  { src: img4, alt: "Fine dining appetizer spread with seasonal ingredients" },
  { src: img5, alt: "Chef's special pasta and herb-roasted platter" },
  { src: img6, alt: "Handcrafted dishes prepared daily at Nawab's Bistro" },
];

const Banner = () => {
  return (
    <div className="text-center">
      <Carousel autoPlay infiniteLoop showStatus={false} showThumbs={false}>
        {slides.map((slide, idx) => (
          <div key={idx}>
            <img
              src={slide.src}
              alt={slide.alt}
              className="max-h-[650px] object-cover"
              loading={idx === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Banner;
