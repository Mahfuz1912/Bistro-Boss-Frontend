import React, { useEffect, useState } from "react";
import SectionIntro from "../../../Shared/SectionIntro";
import SingleTestimonial from "./SingleTestimonial";
import axios from "axios";

const Testimonial = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER_URL}/reviews`)
      .then((response) => {
        setTestimonials(response.data);
      })
      .catch(() => {
        // Silent fail - reviews are non-critical
      });
  }, []);

  return (
    <div>
      <SectionIntro
        title="TESTIMONIALS"
        subtitle="What Our Clients Say About Us"
      />
      <SingleTestimonial testimonials={testimonials} />
    </div>
  );
};

export default Testimonial;
