import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Menu", path: "/menu" },
    { name: "Reservation", path: "/reservation" },
    { name: "Events", path: "/events" },
    { name: "Location", path: "/location" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        scrolled ? "glass-nav py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="font-serif text-2xl md:text-3xl font-black tracking-widest text-joy-cream hover:text-joy-gold transition-colors duration-300"
          data-cursor="joy"
        >
          JOY
        </Link>

        {/* Links */}
        <div className="flex items-center space-x-6 md:space-x-12">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`font-sans text-xs md:text-sm uppercase tracking-widest transition-colors duration-300 font-semibold ${
                  isActive
                    ? "text-joy-gold"
                    : "text-joy-cream hover:text-joy-gold"
                }`}
                data-cursor="view"
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
