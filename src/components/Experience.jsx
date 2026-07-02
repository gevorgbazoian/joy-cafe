import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_SECTIONS } from "../utils/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const videoContainersRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const textBlocks = gsap.utils.toArray(".exp-text-block");

    // ScrollTrigger to update active index based on viewport position
    const triggers = textBlocks.map((block, idx) => {
      return ScrollTrigger.create({
        trigger: block,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => setActiveIdx(idx),
        onEnterBack: () => setActiveIdx(idx),
      });
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    // Crossfade videos when active index changes
    videoContainersRef.current.forEach((videoContainer, idx) => {
      if (!videoContainer) return;
      if (idx === activeIdx) {
        gsap.to(videoContainer, { opacity: 1, duration: 1.0, ease: "power2.out" });
        const videoEl = videoContainer.querySelector("video");
        if (videoEl) videoEl.play().catch(() => {});
      } else {
        gsap.to(videoContainer, { opacity: 0, duration: 1.0, ease: "power2.out" });
      }
    });
  }, [activeIdx]);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-joy-dark flex flex-col md:flex-row min-h-screen z-20 border-t border-joy-gold/10"
    >
      {/* Sticky Left - Video Container */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-screen md:sticky md:top-0 overflow-hidden bg-joy-dark/90">
        {EXPERIENCE_SECTIONS.map((section, idx) => (
          <div
            key={section.id}
            ref={(el) => (videoContainersRef.current[idx] = el)}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 opacity-0"
            style={{ zIndex: idx === activeIdx ? 10 : 1 }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover select-none pointer-events-none"
            >
              <source src={section.video} type="video/mp4" />
            </video>
            {/* Dark glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-joy-dark/60 md:to-joy-dark/80 z-10" />
            <div className="absolute inset-0 bg-joy-dark/10 z-10" />
          </div>
        ))}

        {/* Floating Indicator Title */}
        <div className="absolute bottom-8 left-8 z-30 select-none hidden md:block">
          <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-1">
            Dining Experience
          </span>
          <h4 className="font-serif text-2xl font-bold text-joy-cream capitalize">
            {EXPERIENCE_SECTIONS[activeIdx].id}
          </h4>
        </div>
      </div>

      {/* Scrollable Right - Text Content */}
      <div className="w-full md:w-1/2 flex flex-col relative z-10">
        {EXPERIENCE_SECTIONS.map((section, idx) => (
          <div
            key={section.id}
            className="exp-text-block min-h-[50vh] md:min-h-screen flex items-center px-8 md:px-20 py-16 md:py-0 border-b border-joy-gold/5 last:border-b-0"
          >
            <div className="max-w-md">
              <span className="text-joy-gold text-xs uppercase tracking-widest font-bold block mb-4">
                {section.subtitle}
              </span>
              <h3 className="font-serif text-4xl md:text-6xl font-bold text-joy-cream mb-6">
                {section.title}
              </h3>
              <p className="font-sans text-sm md:text-base text-joy-cream/70 leading-relaxed mb-8">
                {section.description}
              </p>
              <a
                href="/menu"
                className="inline-flex items-center text-joy-gold hover:text-joy-cream text-xs uppercase tracking-widest font-black transition-colors duration-300 border-b border-joy-gold/30 pb-2"
                data-cursor="menu"
              >
                View Menu
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
