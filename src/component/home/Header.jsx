"use client";
import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HashLink } from "react-router-hash-link";
import logo from "../../assets/photo/Bala Dental Logo.png";
import { useTheme } from "../Contexts/ThemeContext.jsx";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const { theme, toggleTheme } = useTheme();

  // Dynamic theme-based styles
  const themeStyles = {
    header:
      theme === "dark"
        ? scrolled
          ? "bg-black/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
        : scrolled
        ? "bg-white/90 backdrop-blur-md shadow-lg"
        : "bg-transparent",
    text: theme === "dark" ? "text-white" : "text-gray-900",
  };

  // Detect scroll to change header background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu items
  const menuItems = [
    { label: "Home", path: "/#home" },
    {
      label: "Products",
      dropdown: [
        { label: "Product Portfolio", path: "/productPortfolio" },
        { label: "Product Brands", path: "/productBrands" },
      ],
    },
    { label: "Technology", path: "/#technology" },
    { label: "Infrastructure", path: "/#infrastructure" },
    { label: "About Us", path: "/#baladentallab" },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${themeStyles.header}`}
    >
      <div className="w-full px-5 sm:px-8 lg:px-10">
        <nav className="flex justify-between items-center h-20 sm:h-24 relative">
          {/* ===== LOGO ===== */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex justify-center items-center w-30 max-w-[160px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[300px] xl:max-w-[340px]">
              <img
                src={logo}
                alt="Bala Dental Labs Logo"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* ===== DESKTOP MENU ===== */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {menuItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.button
                    className={`flex items-center font-semibold tracking-wide transition-all duration-300 ${
                      activeDropdown === item.label
                        ? "text-cyan-600"
                        : `${themeStyles.text} hover:text-cyan-600`
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      className={`ml-1 mt-0.5 transition-transform duration-300 ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </motion.button>

                  <AnimatePresence>
                    {activeDropdown === item.label && (
                      <motion.ul
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-1/2 transform -translate-x-1/2 mt-4 w-60 bg-white/95 
                                   backdrop-blur-md border border-white/40 rounded-xl shadow-xl z-50 py-2"
                      >
                        {item.dropdown.map((sub) => (
                          <motion.li
                            key={sub.label}
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            <HashLink
                              smooth
                              to={sub.path}
                              className="block text-center px-4 py-2.5 text-gray-700 hover:bg-cyan-50 
                                         hover:text-cyan-700 font-medium transition-all duration-200 rounded-lg"
                            >
                              {sub.label}
                            </HashLink>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div key={item.label} whileHover={{ y: -2 }}>
                  <HashLink
                    smooth
                    to={item.path}
                    className={`relative font-semibold transition-colors duration-200 ${themeStyles.text} hover:text-cyan-600`}
                  >
                    {item.label}
                    <motion.span
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-600 rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </HashLink>
                </motion.div>
              )
            )}

            {/* ===== DESKTOP THEME TOGGLE ===== */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-1 rounded-full bg-gray-200 dark:bg-gray-800 transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={28} className="text-amber-400" />
              ) : (
                <Moon size={28} className="text-gray-700" />
              )}
            </motion.button>
          </div>

          {/* ===== MOBILE BUTTONS (Theme + Menu) ===== */}
          <div className="md:hidden flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={20} className="text-amber-400" />
              ) : (
                <Moon size={20} className="text-gray-700" />
              )}
            </motion.button>

            {/* Menu Toggle */}
            <button
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X size={28} className="text-cyan-600" />
              ) : (
                <Menu size={28} className={`${themeStyles.text}`} />
              )}
            </button>
          </div>
        </nav>

        {/* ===== MOBILE MENU ===== */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className={`md:hidden overflow-hidden rounded-b-2xl shadow-xl border-t ${
                theme === "dark"
                  ? "bg-black/80 border-gray-700 text-white"
                  : "bg-white/80 border-gray-200 text-gray-900"
              } backdrop-blur-xl`}
            >
              <div className="py-6 space-y-4 text-center">
                {menuItems.map((item) =>
                  item.dropdown ? (
                    <div key={item.label}>
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.label ? null : item.label
                          )
                        }
                        className="block w-full text-lg font-semibold flex justify-center items-center hover:text-cyan-600"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`ml-2 transition-transform duration-300 ${
                            activeDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-1 mt-3"
                        >
                          {item.dropdown.map((sub) => (
                            <motion.div
                              key={sub.label}
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.2 }}
                            >
                              <HashLink
                                smooth
                                to={sub.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="block text-base hover:text-cyan-600 hover:bg-cyan-50 
                                           py-2 rounded-lg transition-all duration-200 mx-auto w-[80%]"
                              >
                                {sub.label}
                              </HashLink>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  ) : (
                    <HashLink
                      key={item.label}
                      smooth
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-lg font-semibold hover:text-cyan-600 transition-colors"
                    >
                      {item.label}
                    </HashLink>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
