import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SIGNATURE_DISHES } from "../utils/constants";

gsap.registerPlugin(ScrollTrigger);

export default function SignatureSlider() {
  const containerRef = useRef(null);
  const scrollSectionRef = useRef(null);

  useEffect(() => {
    const scrollSection = scrollSectionRef.current;
    const container = containerRef.current;
    if (!scrollSection || !container) return;

    // Wait for images to load to get correct widths (or use 500vw as standard)
    const amountToScroll = () => scrollSection.scrollWidth - window.innerWidth;

    const pin = gsap.to(scrollSection, {
      x: () => -amountToScroll(),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${amountToScroll()}`,
        invalidateOnRefresh: true,
      },
    });

    // Parallax effect on image containers within panels
    const panels = gsap.utils.toArray(".signature-panel");
    panels.forEach((panel) => {
      const img = panel.querySelector(".panel-img");
      const title = panel.querySelector(".panel-title");
      const desc = panel.querySelector(".panel-desc");

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.3, xPercent: -10 },
          {
            scale: 1,
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: pin,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      }

      if (title && desc) {
        gsap.fromTo(
          [title, desc],
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: pin,
              start: "left 60%",
              end: "left 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });

    return () => {
      pin.scrollTrigger?.kill();
      pin.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-joy-dark overflow-hidden">
      {/* Absolute Sticky Section Header */}
      <div className="absolute top-10 left-6 md:left-24 z-30">
        <span className="text-joy-gold text-xs uppercase tracking-widest font-semibold block mb-2">
          Our Specialities
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-black text-joy-cream">
          SIGNATURE DISHES
        </h2>
      </div>

      {/* Horizontal Panels */}
      <div
        ref={scrollSectionRef}
        className="flex flex-nowrap h-screen w-[500vw]"
      >
        {SIGNATURE_DISHES.map((dish, index) => (
          <div
            key={dish.id}
            className="signature-panel flex-shrink-0 w-screen h-screen relative flex items-center justify-center bg-joy-dark"
          >
            {/* Split Layout Container */}
            <div className="w-full h-full flex flex-col md:flex-row">
              {/* Image side - takes full height on mobile/desktop */}
              <div className="w-full md:w-1/2 h-[50vh] md:h-full overflow-hidden relative">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="panel-img w-full h-full object-cover select-none"
                />
                <div className="absolute inset-0 bg-joy-dark/30 pointer-events-none" />
              </div>

              {/* Text side - detailed recipe */}
              <div className="w-full md:w-1/2 h-[50vh] md:h-full flex flex-col justify-center px-8 md:px-20 bg-joy-dark border-t md:border-t-0 md:border-l border-joy-gold/10 relative z-20">
                <div className="max-w-md">
                  <span className="font-serif italic text-joy-gold text-lg md:text-xl block mb-2">
                    Signature #{index + 1}
                  </span>
                  <h3
                    className="panel-title font-serif text-4xl md:text-6xl font-bold text-joy-cream mb-4 opacity-0"
                  >
                    {dish.name}
                  </h3>
                  <p
                    className="panel-desc font-sans text-sm md:text-base text-joy-cream/70 leading-relaxed mb-6 opacity-0"
                  >
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-joy-cream/10 pt-6">
                    <span className="font-serif text-2xl md:text-3xl font-black text-joy-gold">
                      {dish.price}
                    </span>
                    <Link
                      to="/reservation"
                      className="px-6 py-3 border border-joy-gold hover:bg-joy-gold text-joy-gold hover:text-joy-dark font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300"
                      data-cursor="reserve"
                    >
                      Book A Table
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
