import React from "react";

import Location from "./Component/Location";
import ContactFrom from "./Component/ContactFrom";
import SharedBanner from "../Shared/SharedBanner";
import bannerImg from "../../assets/assets/contact/banner.jpg";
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

      <div className="max-w-7xl mx-auto  space-y-12">
        <Location />
        <ContactFrom />
      </div>
    </div>
  );
};

export default Contact;
