import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter } from "react-icons/fa6";
import { GrInstagram } from "react-icons/gr";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiClock,
  FiArrowUp,
} from "react-icons/fi";
import usePreferences from "../../hooks/usePreferences";

const Footer = () => {
  const { t } = usePreferences();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-20 bg-[#111418] text-gray-300 border-t-2 border-[#D1A054]/60 font-inter">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <Link to="/" className="inline-block leading-none">
            <span className="font-extrabold text-2xl font-main text-white tracking-wide block">
              Bistro Boss
            </span>
            <span className="text-[11px] tracking-[0.38em] font-semibold font-main text-[#D1A054] block mt-1">
              RESTAURANT
            </span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            Handcrafted dishes prepared fresh with seasonal ingredients, classic
            techniques, and warm hospitality — dine in or order online.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#D1A054] hover:border-[#D1A054] hover:text-black transition-all duration-300"
            >
              <FaFacebookF size={15} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#D1A054] hover:border-[#D1A054] hover:text-black transition-all duration-300"
            >
              <GrInstagram size={15} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#D1A054] hover:border-[#D1A054] hover:text-black transition-all duration-300"
            >
              <FaTwitter size={15} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-main font-semibold text-lg uppercase tracking-wider mb-4 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#D1A054]">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-[#D1A054] hover:translate-x-1 inline-block transition-all"
              >
                {t("home")}
              </Link>
            </li>
            <li>
              <Link
                to="/our-menu"
                className="hover:text-[#D1A054] hover:translate-x-1 inline-block transition-all"
              >
                {t("ourMenu")}
              </Link>
            </li>
            <li>
              <Link
                to="/our-shop"
                className="hover:text-[#D1A054] hover:translate-x-1 inline-block transition-all"
              >
                {t("ourShop")}
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-[#D1A054] hover:translate-x-1 inline-block transition-all"
              >
                {t("contactUs")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-main font-semibold text-lg uppercase tracking-wider mb-4 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#D1A054]">
            {t("contactUs")}
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <FiMapPin className="text-[#D1A054] shrink-0 mt-0.5" size={16} />
              <span>123 Bistro Avenue, Downtown, Dhaka 1205</span>
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="text-[#D1A054] shrink-0" size={16} />
              <a
                href="mailto:hello@bistroboss.com"
                className="hover:text-[#D1A054] transition-colors"
              >
                hello@bistroboss.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-[#D1A054] shrink-0" size={16} />
              <a
                href="tel:+8801923456789"
                className="hover:text-[#D1A054] transition-colors"
              >
                +88 01923-456789
              </a>
            </li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-white font-main font-semibold text-lg uppercase tracking-wider mb-4 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-[#D1A054]">
            Opening Hours
          </h3>
          <div className="space-y-3 text-sm bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="flex items-center gap-2 text-gray-300">
                <FiClock className="text-[#D1A054]" size={14} /> Mon – Fri
              </span>
              <span className="font-semibold text-white">08:00 – 22:00</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-gray-300">
                <FiClock className="text-[#D1A054]" size={14} /> Sat – Sun
              </span>
              <span className="font-semibold text-white">10:00 – 23:00</span>
            </div>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open Daily for Dine-In &amp; Delivery
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#0B0D10] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>
            Copyright © {new Date().getFullYear()} – All rights reserved by{" "}
            <span className="text-[#D1A054] font-semibold">
              Bistro Boss Restaurant
            </span>
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#D1A054] transition-colors cursor-pointer"
            aria-label="Scroll back to top"
          >
            Back to Top <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
