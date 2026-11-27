import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  HiMenu,
  HiX,
  HiShoppingCart,
  HiUsers,
  HiOutlineBell,
} from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import {
  toggleLanguage,
  selectTranslate,
} from "../../redux/features/translateSlice";
import {
  logout as logoutAction,
  selectToken,
} from "../../redux/features/authSlice";
import {
  useGetWishlistQuery,
  useLogoutMutation,
  useGetNotificationsQuery,
  useGetCartQuery,
  useGetUserQuery,
} from "../../redux/features/apiSlice";
import UAE from "../../assets/images/NavBar/UAE.png";
import UK from "../../assets/images/NavBar/UK.png";
import logo from "../../assets/images/NavBar/a_logo_for_a_gift_app_named_bella_regalo_keep_the_exact_icon_from.png";
import { toast } from "react-hot-toast";
import { skipToken } from "@reduxjs/toolkit/query";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const location = useLocation();
  const lang = useSelector(selectTranslate);
  const { t, i18n } = useTranslation();
  const token = useSelector(selectToken);
  const isAuthenticated = Boolean(token);

  const { data: apiUser } = useGetUserQuery(undefined, {
    skip: !token,
  });
  const authUser = useSelector((state) => state.auth.user);
  const user = apiUser || authUser;

  const { data: cartData } = useGetCartQuery(undefined, {
    skip: !token,
  });

  const cartCount = Array.isArray(cartData?.data?.cartItems)
    ? cartData.data.cartItems.length
    : 0;

  const { data: notificationsResponse } = useGetNotificationsQuery(undefined, {
    skip: !token,
    pollingInterval: 60000,
  });

  const notificationsList = Array.isArray(notificationsResponse)
    ? notificationsResponse
    : notificationsResponse?.data || notificationsResponse?.notifications || [];

  const unreadNotificationsCount = isAuthenticated
    ? notificationsList.filter((n) => !n.read_at && !n.is_read).length
    : 0;

  const [logoutApi, { isLoading }] = useLogoutMutation();

  useGetWishlistQuery(token ? undefined : skipToken);

  const loading = useSelector((state) => state.loader.isLoading);
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Search With Items", path: "/search" },
    { label: "Friends", path: "/friends", icon: HiUsers },
    { label: "Wishlist", path: "/wishlist" },
    { label: "Trackorder", path: "/orders" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    i18n.changeLanguage(lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang, i18n]);

  const handleLogout = async () => {
    try {
      if (token) {
        await logoutApi().unwrap();
      }
      dispatch(logoutAction());
      toast.success(t("Logout successful!"));
      navigate("/");
    } catch (error) {
      dispatch(logoutAction());
      toast.error(error?.data?.message || t("Logout failed"));
    }
  };

  const profileImg = user?.profile_img || user?.profileImg;
  const getImageUrl = (img) => {
    if (!img) return null;
    if (img.startsWith("http")) return img;
    return `https://cdb-back.bw-businessworld.net/${img}`;
  };

  const avatarFallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    user?.name || "User",
  )}`;
  const resolvedProfileImg = profileImg
    ? getImageUrl(profileImg)
    : avatarFallback;

  const NotificationButton = ({ isMobile = false }) => (
    <Link
      to="/notifications"
      aria-label={t("Notifications")}
      className="relative group inline-flex items-center justify-center"
    >
      <div
        className={
          isMobile
            ? "w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center transition-all duration-300 active:scale-95"
            : "w-11 h-11 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-md group-hover:border-primary"
        }
      >
        <HiOutlineBell
          size={isMobile ? 21 : 22}
          className={`text-primary transition-transform duration-300 ${
            unreadNotificationsCount > 0 ? "group-hover:rotate-12" : ""
          }`}
        />
      </div>

      <AnimatePresence>
        {unreadNotificationsCount > 0 && (
          <motion.span
            key={unreadNotificationsCount}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 text-white text-[11px] font-bold flex items-center justify-center shadow-md ring-2 ring-white"
          >
            <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-40 pointer-events-none" />
            <span className="relative z-10">
              {unreadNotificationsCount > 99 ? "99+" : unreadNotificationsCount}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );

  return (
    <nav className="fixed top-0 w-full left-0 right-0 z-50 shadow-md bg-white text-gray-800 transition-colors duration-300">
      <div className="px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center gap-4 py-4 w-full">
          <Link to="/" className="inline-block shrink-0">
            <img
              className="w-auto h-12 transition-transform duration-300 hover:scale-110"
              src={logo}
              alt="logo"
            />
          </Link>

          <div className="hidden md:flex flex-1 items-center justify-between">
            <div className="flex items-center gap-6 mx-4">
              {navLinks.map(({ label, path }) => (
                <Link
                  key={label}
                  to={path}
                  className={`relative font-medium transition hover:text-primary whitespace-nowrap ${
                    location.pathname === path
                      ? "text-primary"
                      : "text-gray-700"
                  }`}
                >
                  {t(label)}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300 ${
                      location.pathname === path ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => dispatch(toggleLanguage())}
                aria-label={t("Switch Language")}
                className="w-9 h-9 rounded-full overflow-hidden shadow-md hover:scale-110 transition-transform border border-gray-300 bg-gray-100"
              >
                <img
                  src={lang === "en" ? UAE : UK}
                  alt={lang === "en" ? "Arabic Flag" : "English Flag"}
                  className="w-full h-full object-cover"
                />
              </button>

              <Link
                to="/cart"
                aria-label={t("Cart")}
                className="relative p-2 transition hover:text-primary"
              >
                <HiShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full font-bold ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              <NotificationButton />

              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    className="flex items-center justify-center"
                  >
                    <img
                      key={resolvedProfileImg}
                      src={resolvedProfileImg}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = avatarFallback;
                      }}
                      alt="user"
                      className="w-10 h-10 rounded-full object-cover border-2 border-gray-300 shadow-md"
                    />
                  </Link>
                  <button
                    onClick={handleLogout}
                    disabled={isLoading}
                    className={`px-5 py-2 rounded-lg text-sm text-white shadow-lg transition flex items-center gap-2 ${
                      isLoading
                        ? "bg-red-400 cursor-not-allowed"
                        : "bg-red-500 hover:bg-red-600"
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t("Logging out...")}
                      </>
                    ) : (
                      t("Logout")
                    )}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-5 py-2 rounded-lg text-sm bg-third text-white shadow-lg transition"
                  >
                    {t("Login")}
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 rounded-lg text-sm bg-primary text-white shadow-lg transition"
                  >
                    {t("Sign Up")}
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => dispatch(toggleLanguage())}
              aria-label={t("Switch Language")}
              className="w-9 h-9 rounded-full overflow-hidden shadow-md hover:scale-110 transition border border-gray-300 bg-gray-100"
            >
              <img
                src={lang === "en" ? UAE : UK}
                alt="flag"
                className="w-full h-full object-cover"
              />
            </button>

            <Link
              to="/cart"
              aria-label={t("Cart")}
              className="relative p-1.5 transition hover:text-primary"
            >
              <HiShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full font-bold ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <NotificationButton isMobile />

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t("Menu")}
              className="text-gray-800 hover:text-primary transition p-1"
            >
              {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white rounded-t-3xl shadow-2xl p-8 mx-4 sm:mx-10 md:hidden"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition"
              >
                <HiX size={30} />
              </button>

              <img
                src={logo}
                alt="Logo"
                className="w-20 h-20 mb-4 object-contain opacity-90"
              />

              <div className="flex flex-col items-center space-y-4 w-full text-center">
                {navLinks.map(({ label, path }) => (
                  <Link
                    key={label}
                    to={path}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-gray-700 hover:text-primary transition"
                  >
                    <div className="flex items-center gap-3">
                      <span>{t(label)}</span>
                    </div>
                  </Link>
                ))}

                <div className="border-t border-gray-300 w-full my-4" />

                {isAuthenticated ? (
                  <>
                    <Link
                      onClick={() => setIsOpen(false)}
                      to="/profile"
                      className="flex items-center justify-center gap-3 text-lg font-medium text-gray-700 hover:text-primary transition"
                    >
                      <img
                        key={resolvedProfileImg}
                        src={resolvedProfileImg}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = avatarFallback;
                        }}
                        alt="user"
                        className="w-9 h-9 rounded-full object-cover border border-gray-300"
                      />
                      <span>{t("Profile")}</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      disabled={loading}
                      className={`px-5 py-2 rounded-lg text-sm text-white shadow-lg transition flex items-center justify-center gap-2 ${
                        loading
                          ? "bg-red-400 cursor-not-allowed"
                          : "bg-red-500 hover:bg-red-600"
                      }`}
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          {t("Logging out...")}
                        </>
                      ) : (
                        t("Logout")
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      onClick={() => setIsOpen(false)}
                      className="w-full py-2 rounded-lg bg-third text-white font-medium text-center hover:bg-secondary/90 transition"
                      to="/login"
                    >
                      {t("Login")}
                    </Link>
                    <Link
                      onClick={() => setIsOpen(false)}
                      className="w-full py-2 rounded-lg bg-primary text-white font-medium text-center hover:bg-primary/90 transition"
                      to="/register"
                    >
                      {t("Sign Up")}
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
