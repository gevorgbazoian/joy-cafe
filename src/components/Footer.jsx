import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const containerRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const element = footerRef.current;
    const container = containerRef.current;
    if (!element || !container) return;

    // Parallax footer reveal using GSAP
    gsap.fromTo(
      element,
      { yPercent: -35, opacity: 0.5 },
      {
        yPercent: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-joy-dark overflow-hidden z-10"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
    >
      <footer
        ref={footerRef}
        className="w-full bg-joy-dark border-t border-joy-gold/20 py-16 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="flex flex-col space-y-4">
            <h2 className="font-serif text-3xl font-bold tracking-widest text-joy-cream">
              JOY
            </h2>
            <p className="font-serif italic text-joy-gold text-sm">
              ALWAYS WITH JOY
            </p>
            <p className="text-joy-cream/60 text-xs md:text-sm max-w-xs leading-relaxed">
              Experience the art of cinematic dining, where every dish is a
              masterpiece and every moment is filled with joy.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-serif text-joy-gold text-lg font-medium">
              Navigation
            </h3>
            <div className="flex flex-col space-y-2 text-sm text-joy-cream/70">
              <Link to="/menu" className="hover:text-joy-gold transition-colors duration-300" data-cursor="menu">
                Menu
              </Link>
              <Link to="/reservation" className="hover:text-joy-gold transition-colors duration-300" data-cursor="reserve">
                Reservation
              </Link>
              <Link to="/events" className="hover:text-joy-gold transition-colors duration-300" data-cursor="view">
                Events
              </Link>
              <Link to="/location" className="hover:text-joy-gold transition-colors duration-300" data-cursor="view">
                Location
              </Link>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-serif text-joy-gold text-lg font-medium">
              Hours
            </h3>
            <div className="text-sm text-joy-cream/70 space-y-1">
              <p>Every Day</p>
              <p className="text-joy-cream font-bold">10:00 AM – 10:00 PM</p>
            </div>
          </div>

          {/* Socials & Contacts */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-serif text-joy-gold text-lg font-medium">
              Connect
            </h3>
            <div className="text-sm text-joy-cream/70 space-y-1">
              <p>Phone: +374 10 123456</p>
              <p>Email: enjoy@joycafe.com</p>
            </div>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-joy-cream/20 flex items-center justify-center text-joy-cream hover:text-joy-gold hover:border-joy-gold transition-all duration-300"
                data-cursor="instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-joy-cream/20 flex items-center justify-center text-joy-cream hover:text-joy-gold hover:border-joy-gold transition-all duration-300"
                data-cursor="facebook"
              >
                <FaFacebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-joy-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-joy-cream/40">
          <p>© {new Date().getFullYear()} Joy Cafe. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-serif italic">Created Always With Joy</p>
        </div>
      </footer>
    </div>
  );
}
