import { MenuIcon, XIcon, UserIcon, LogOutIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { navlinks } from "../data/navlinks";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  // ✅ Check login status (from token or context)
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <>
      {/* 🌸 Navbar */}
      <motion.nav
        className="fixed top-0 z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-32 backdrop-blur"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 70 }}
      >
        <Link to="/">
          <img
            className="h-10 w-20"
            src="/assets/Gemini_Generated_Image_dnvkoydnvkoydnvk-removebg-preview.png"
            alt="logo"
          />
        </Link>

        {/* 🧭 Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navlinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="hover:text-pink-500 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* 👤 Right Side Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <Link
                to="/signup"
                className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 rounded-full"
              >
                Signup
              </Link>
              <Link
                to="/login"
                className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 rounded-full"
              >
                Login
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-pink-600 hover:bg-pink-700"
              >
                <UserIcon size={18} />
                <span>Profile</span>
              </button>

              {/* Profile Dropdown */}
              {showProfile && (
                <div className="absolute right-0 mt-2 bg-gray-900 border border-pink-600 rounded-lg shadow-lg w-48">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-800"
                    onClick={() => setShowProfile(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 hover:bg-gray-800"
                    onClick={() => setShowProfile(false)}
                  >
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-800 flex items-center gap-2 text-red-400"
                  >
                    <LogOutIcon size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ☰ Mobile Menu Button */}
        <button onClick={() => setIsOpen(true)} className="md:hidden">
          <MenuIcon size={26} className="active:scale-90 transition" />
        </button>
      </motion.nav>

      {/* 📱 Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/80 backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {navlinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            onClick={() => setIsOpen(false)}
            className="hover:text-pink-400"
          >
            {link.name}
          </Link>
        ))}

        {!isLoggedIn ? (
          <>
            <Link
              to="/signup"
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 bg-pink-600 rounded-full"
            >
              Signup
            </Link>
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 bg-pink-600 rounded-full"
            >
              Login
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 bg-gray-800 rounded-full"
            >
              My Profile
            </Link>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-full"
            >
              Logout
            </button>
          </>
        )}

        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 bg-pink-600 p-2 rounded-md"
        >
          <XIcon />
        </button>
      </div>
    </>
  );
}
