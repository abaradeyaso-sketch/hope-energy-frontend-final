import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Info,
  Wrench,
  Briefcase,
  Newspaper,
  Phone,
  Menu,
  X,
} from "lucide-react";

export default function Header({ navSolid = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false); // ✅ mobile menu
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScroll = (e, sectionId) => {
    e.preventDefault();
    setOpenMenu(false);
    if (location.pathname === "/") {
      if (sectionId === "home") window.scrollTo({ top: 0, behavior: "smooth" });
      else {
        const section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        if (sectionId === "home") window.scrollTo({ top: 0, behavior: "smooth" });
        else {
          const section = document.getElementById(sectionId);
          if (section) section.scrollIntoView({ behavior: "smooth" });
        }
      }, 800);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 shadow-md transition-all duration-500 font-sans">

      {/* ✅ TOP INFO BAR */}
      <div className="relative bg-gradient-to-r from-emerald-800 via-green-600 to-lime-500 text-white text-xs sm:text-sm shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_60%)]"></div>

        <div className="relative flex flex-col md:flex-row items-center justify-center md:justify-between px-3 sm:px-6 py-1.5 sm:py-2 max-w-7xl mx-auto text-center md:text-left">
          <div className="flex items-center space-x-2 mb-1 md:mb-0">
            🤝
            <span>
              Welcome to <strong className="font-semibold">HOPE ENERGY & ELECTROMECHANICAL WORK PLC</strong>
            </span>
          </div>

          <div className="flex flex-wrap justify-center items-center space-x-4 sm:space-x-6 font-light">
            <div className="flex items-center space-x-1">
              <Phone size={14} className="text-white" />
              <span>+251 19238224</span>
            </div>
            <div className="flex items-center space-x-1">
              ✉️ <span>hopeenergy1923@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ MAIN NAV BAR */}
      <div
        className={`flex items-center justify-between px-4 sm:px-6 py-3 backdrop-blur-md transition-all duration-500 ${
          scrolled || navSolid
            ? "bg-white/95 shadow-lg"
            : "bg-white/90 border-b border-green-100"
        }`}
      >
        {/* ✅ LOGO */}
        <Link
          to="/"
          className="flex items-center space-x-2 group transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="relative flex items-center justify-center p-[2px] rounded-full bg-gradient-to-tr from-green-100 to-yellow-50">
            <img
              src="/assets/logo.png"
              alt="Hope Energy"
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white object-contain border border-green-500 shadow-sm"
            />
          </div>
          <div>
            <h1 className="font-extrabold text-green-700 text-base sm:text-lg leading-tight">
              Hope Energy
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-500 font-medium">
              ELECTROMECHANICAL WORK PLC
            </p>
          </div>
        </Link>

        {/* ✅ DESKTOP NAV MENU */}
        <nav className="hidden md:flex items-center space-x-3 text-sm font-semibold text-gray-700">
          {[
            { id: "home", label: "Home", icon: <Home size={16} /> },
            { id: "about", label: "About", icon: <Info size={16} /> },
            { id: "services", label: "Services", icon: <Wrench size={16} /> },
            { id: "projects", label: "Projects", icon: <Briefcase size={16} /> },
            { id: "news", label: "News", icon: <Newspaper size={16} /> },
          ].map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              onClick={(e) => handleScroll(e, link.id)}
              className="flex items-center space-x-1 px-2 md:px-4 py-2 rounded-full border border-transparent hover:border-green-600 hover:bg-green-50 hover:text-green-700 transition-all duration-300"
            >
              {link.icon}
              <span>{link.label}</span>
            </a>
          ))}

          {/* ✅ Desktop Contact Btn */}
          <button
            onClick={(e) => handleScroll(e, "contact")}
            className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-4 md:px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center"
          >
            <Phone size={16} className="mr-1" /> Contact
          </button>
        </nav>

        {/* ✅ MOBILE HAMBURGER */}
        <button
          className="md:hidden text-green-700"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ✅ MOBILE DROPDOWN MENU */}
      {openMenu && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-3 text-sm font-semibold text-gray-700">
          {[
            { id: "home", label: "Home" },
            { id: "about", label: "About" },
            { id: "services", label: "Services" },
            { id: "projects", label: "Projects" },
            { id: "news", label: "News" },
          ].map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              onClick={(e) => handleScroll(e, link.id)}
              className="block py-2 border-b border-gray-200"
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={(e) => handleScroll(e, "contact")}
            className="w-full bg-green-600 text-white py-2 rounded-lg"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
