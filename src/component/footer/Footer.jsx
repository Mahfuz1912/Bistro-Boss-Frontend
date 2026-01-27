import { FaFacebookF, FaTwitter } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";

const Footer = () => {
  return (
    <div className="mt-16">
      {/* Top Footer */}
      <div className="flex flex-col md:flex-row text-white font-inter">
        {/* Contact Section */}
        <div className="md:w-1/2 bg-[#1F2937] min-h-[350px] flex flex-col justify-center items-center text-center px-6 space-y-3">
          <h1 className="font-medium text-3xl">CONTACT US</h1>
          <div className="text-lg font-medium space-y-1">
            <p>1234 Street Name, City, State, 12345</p>
            <p>Email: contact@company.com</p>
            <p>Phone: (123) 456-7890</p>
            <p>Mon - Fri: 08:00 - 22:00</p>
            <p>Sat - Sun: 10:00 - 23:00</p>
          </div>
        </div>

        {/* Social Section */}
        <div className="md:w-1/2 bg-[#111827] min-h-[350px] flex flex-col justify-center items-center text-center px-6">
          <h1 className="font-medium text-3xl">FOLLOW US</h1>
          <p className="font-medium my-3 text-lg">Join us on social media</p>

          <div className="text-4xl flex gap-8 mt-5">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-blue-500 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-pink-500 transition"
            >
              <GrInstagram />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="hover:text-sky-400 transition"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <footer className="bg-neutral text-white text-center p-4">
        <p>
          Copyright © {new Date().getFullYear()} – All rights reserved by Bistro
          Boss Restaurant
        </p>
      </footer>
    </div>
  );
};

export default Footer;
