import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import res from "../assets/FRONTEND RESUME.pdf";

const links = ["home", "about", "skills", "education", "projects", "contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  // Detect scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Apply theme
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Smooth scroll
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 60,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-18 z-50 transition-all duration-300  ${
        scrolled
          ? "bg-(--card)/80 backdrop-blur-lg shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-0 py-3 text-center">
        {/* Brand */}
        <div className="flex items-center  gap-4">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-primary tracking-wide"
          >
           VADITHYA KRISHNA PRASAD
          </motion.a>
          <a
            href={res}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block border border-primary text-sm px-3 py-1 rounded-md hover:bg-primary hover:text-white transition"
          >
            Resume
          </a>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 items-center text-gray-300">
          {links.map((link) => (
            <motion.li key={link} whileHover={{ y: -2 }}>
              <button
                onClick={() => scrollToSection(link)}
                className="capitalize hover:text-primary transition-colors"
              >
                {link}
              </button>
            </motion.li>
          ))}
          <li>
            <button
              onClick={() =>
                setTheme((t) => (t === "dark" ? "light" : "dark"))
              }
              aria-label="Toggle theme"
              className="p-2 rounded-full transition hover:bg-(--card) hover:text-primary"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </li>
        </ul>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-3 text-gray-200">
          <button
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label="Toggle theme"
            className="p-2 rounded-full transition hover:bg-(--card) hover:text-primary"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="p-2 rounded-md hover:text-primary"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-(--card)/95 backdrop-blur-lg border-t border-gray-800"
          >
            <ul className="flex flex-col gap-5 py-6 px-6 text-gray-200 text-lg">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      scrollToSection(link);
                      setOpen(false);
                    }}
                    className="capitalize hover:text-primary transition w-full text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-primary rounded-md text-center py-2 mt-2 hover:bg-primary hover:text-white transition"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
