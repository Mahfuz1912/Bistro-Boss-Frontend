import { useEffect, useState } from "react";
import { PreferencesContext } from "./PreferencesContext";

const TRANSLATIONS = {
  en: {
    home: "Home",
    contactUs: "Contact Us",
    ourMenu: "Our Menu",
    ourShop: "Our Shop",
    dashboard: "Dashboard",
    signIn: "Sign In",
    getStarted: "Get Started",
    profile: "Profile",
    logout: "Logout",
    adminDashboard: "Admin Dashboard",
    myDashboard: "My Dashboard",
    addItems: "Add Items",
    manageItems: "Manage Items",
    manageBookings: "Manage Bookings",
    manageOrders: "Manage Orders",
    readyOrders: "Ready Orders",
    deliveredFailed: "Delivered & Failed",
    manageCoupons: "Manage Coupons",
    messages: "Messages",
    allUsers: "All Users",
    userHome: "User Home",
    reservation: "Reservation",
    paymentHistory: "Payment History",
    myCart: "My Cart",
    addReview: "Add Review",
    myBooking: "My Booking",
    myWishlist: "My Wishlist",
    menu: "Menu",
    shop: "Shop",
    contact: "Contact",
    addToCart: "Add to Cart",
    soldOut: "Sold Out",
    inStock: "In Stock",
    orderNow: "Order Now",
  },
  bn: {
    home: "হোম",
    contactUs: "যোগাযোগ",
    ourMenu: "আমাদের মেনু",
    ourShop: "আমাদের শপ",
    dashboard: "ড্যাশবোর্ড",
    signIn: "লগইন",
    getStarted: "শুরু করুন",
    profile: "প্রোফাইল",
    logout: "লগআউট",
    adminDashboard: "অ্যাডমিন ড্যাশবোর্ড",
    myDashboard: "আমার ড্যাশবোর্ড",
    addItems: "আইটেম যোগ করুন",
    manageItems: "আইটেম ম্যানেজ",
    manageBookings: "বুকিং ম্যানেজ",
    manageOrders: "অর্ডার ম্যানেজ",
    readyOrders: "রেডি অর্ডার",
    deliveredFailed: "ডেলিভার্ড ও ফেইল্ড",
    manageCoupons: "কুপন ম্যানেজ",
    messages: "মেসেজসমূহ",
    allUsers: "সকল ইউজার",
    userHome: "ইউজার হোম",
    reservation: "রিজার্ভেশন",
    paymentHistory: "পেমেন্ট হিস্ট্রি",
    myCart: "আমার কার্ট",
    addReview: "রিভিউ দিন",
    myBooking: "আমার বুকিং",
    myWishlist: "পছন্দের তালিকা",
    menu: "মেনু",
    shop: "শপ",
    contact: "যোগাযোগ",
    addToCart: "কার্টে যোগ করুন",
    soldOut: "স্টক শেষ",
    inStock: "পাওয়া যাচ্ছে",
    orderNow: "অর্ডার করুন",
  },
};

export const PreferencesProvider = ({ children }) => {
  const [lang, setLang] = useState(
    () => localStorage.getItem("bb-lang") || "en",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.removeItem("bb-theme");
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("bb-lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "bn" : "en"));

  const t = (key) =>
    TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;

  return (
    <PreferencesContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export default PreferencesProvider;
