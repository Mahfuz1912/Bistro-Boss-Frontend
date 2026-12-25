import React from "react";
import Location from "./Component/Location";
import ContactFrom from "./Component/ContactFrom";
import SharedBanner from "../Shared/SharedBanner";
import SectionIntro from "../Shared/SectionIntro";
import bannerImg from "../../assets/assets/contact/banner.webp";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  return (
    <div>
      <Helmet>
        <title>Contact | Bistro Boss Restaurant</title>
      </Helmet>
      <SharedBanner
        title="Contact Us"
        subtitle="Would you like to try a dish?"
        bgImg={bannerImg}
      />

      <div className="max-w-7xl mx-auto space-y-12">
        <Location />

        {/* Live Google Map Embed */}
        <section className="px-4">
          <SectionIntro title="Find Us on Map" subtitle="Directions" />
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 mt-8">
            <iframe
              title="Bistro Boss Restaurant Location"
              src="https://www.google.com/maps?q=Dhaka,Bangladesh&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <ContactFrom />
      </div>
    </div>
  );
};

export default Contact;
