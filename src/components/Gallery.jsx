import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY_IMAGES } from "../utils/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Scroll reveal for the gallery items
    const items = el.querySelectorAll(".gallery-item");
    gsap.fromTo(
      items,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-joy-dark py-24 px-6 md:px-12 z-20 border-b border-joy-gold/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-2">
            Visual Story
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-joy-cream">
            THE GALLERY
          </h2>
        </div>

        {/* Pinterest Style Masonry Grid with Parent Hover Group */}
        <div className="group columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className="gallery-item break-inside-avoid relative overflow-hidden bg-joy-dark border border-joy-gold/10 group/item transition-all duration-500 hover:scale-[1.03] group-hover:blur-[2px] group-hover:opacity-40 hover:!blur-0 hover:!opacity-100 cursor-none"
              data-cursor="view"
            >
              {/* Image */}
              <img
                src={img}
                alt={`Joy Cafe Ambience ${idx + 1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover/item:scale-110"
              />

              {/* Overlay on individual item hover */}
              <div className="absolute inset-0 bg-joy-dark/60 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                <span className="text-joy-gold font-serif italic text-base translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300">
                  Joy Atmosphere
                </span>
                <span className="text-joy-cream font-sans text-xs uppercase tracking-widest mt-2 translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300 delay-75">
                  View Detail
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
