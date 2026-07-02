import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FaInstagram, FaFacebook, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function Location() {
  const containerRef = useRef(null);
  const infoRef = useRef(null);
  const mapContainerRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // Entry timeline animations
    tl.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }
    )
      .fromTo(
        infoRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" },
        "-=0.6"
      )
      .fromTo(
        mapContainerRef.current,
        { scaleY: 0, transformOrigin: "bottom center", opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 1.0, ease: "power3.out" },
        "-=0.4"
      );
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen bg-joy-dark pt-32 pb-24 px-6 md:px-12 relative z-20 overflow-hidden"
    >
      {/* Background design glow */}
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-joy-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16 select-none opacity-0">
          <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-2">
            Visit Joy
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-black text-joy-cream mb-4">
            FIND US
          </h2>
          <p className="font-sans text-xs md:text-sm text-joy-cream/50 uppercase tracking-wider max-w-md mx-auto">
            Heart of the City • Welcoming You Everyday
          </p>
        </div>

        {/* Contact & Hours Grid */}
        <div
          ref={infoRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {/* Box 1: Address & Contacts */}
          <div className="bg-zinc-950/70 border border-joy-gold/15 p-8 flex flex-col items-center text-center opacity-0 shadow-lg">
            <div className="w-12 h-12 rounded-full border border-joy-gold/30 flex items-center justify-center text-joy-gold mb-4 text-xl">
              <FaMapMarkerAlt />
            </div>
            <h3 className="font-serif text-xl font-bold text-joy-cream mb-2">
              Our Location
            </h3>
            <p className="font-sans text-xs md:text-sm text-joy-cream/70 leading-relaxed">
              1 Northern Ave, Yerevan, Armenia
            </p>
            <div className="flex flex-col space-y-2 mt-4 text-xs md:text-sm text-joy-gold">
              <span className="flex items-center gap-2">
                <FaPhoneAlt size={12} /> +374 10 123456
              </span>
              <span className="flex items-center gap-2">
                <FaEnvelope size={12} /> enjoy@joycafe.com
              </span>
            </div>
          </div>

          {/* Box 2: Working Hours */}
          <div className="bg-zinc-950/70 border border-joy-gold/15 p-8 flex flex-col items-center text-center opacity-0 shadow-lg">
            <div className="w-12 h-12 rounded-full border border-joy-gold/30 flex items-center justify-center text-joy-gold mb-4 text-xl">
              <FaClock />
            </div>
            <h3 className="font-serif text-xl font-bold text-joy-cream mb-2">
              Working Hours
            </h3>
            <p className="font-sans text-xs md:text-sm text-joy-cream/70 leading-relaxed">
              Open Daily
            </p>
            <p className="font-serif text-lg md:text-xl font-black text-joy-gold mt-2">
              10:00 AM – 10:00 PM
            </p>
            <p className="text-[10px] text-joy-cream/40 mt-1">
              Kitchen closes at 09:30 PM
            </p>
          </div>

          {/* Box 3: Social Connections */}
          <div className="bg-zinc-950/70 border border-joy-gold/15 p-8 flex flex-col items-center text-center opacity-0 shadow-lg">
            <div className="w-12 h-12 rounded-full border border-joy-gold/30 flex items-center justify-center text-joy-gold mb-4 text-xl">
              <FaInstagram />
            </div>
            <h3 className="font-serif text-xl font-bold text-joy-cream mb-2">
              Stay Connected
            </h3>
            <p className="font-sans text-xs md:text-sm text-joy-cream/70 leading-relaxed mb-4">
              Share your Joy experiences on our social channels.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-joy-cream/20 flex items-center gap-2 text-joy-cream text-xs uppercase tracking-widest font-black hover:text-joy-gold hover:border-joy-gold transition-all duration-300"
                data-cursor="instagram"
              >
                <FaInstagram size={14} /> Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-joy-cream/20 flex items-center gap-2 text-joy-cream text-xs uppercase tracking-widest font-black hover:text-joy-gold hover:border-joy-gold transition-all duration-300"
                data-cursor="facebook"
              >
                <FaFacebook size={14} /> Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Grayscaled Dark Map Embed Container */}
        <div
          ref={mapContainerRef}
          className="w-full h-[450px] border border-joy-gold/20 shadow-2xl relative z-10 overflow-hidden opacity-0"
        >
          <iframe
            title="Joy Cafe Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.1691238686154!2d44.5126839!3d40.1834241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406ab6ff8129ad27%3A0x600f1c6fb6ea80e!2sNorthern%20Ave%2C%20Yerevan%2C%20Armenia!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
