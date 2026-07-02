import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Ingredients() {
  const containerRef = useRef(null);
  const freshRef = useRef(null);
  const organicRef = useRef(null);
  const localRef = useRef(null);
  const premiumRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // fresh comes from Left
      gsap.fromTo(
        freshRef.current,
        { xPercent: -100, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            end: "bottom 30%",
            scrub: 1,
          },
        }
      );

      // organic comes from Right
      gsap.fromTo(
        organicRef.current,
        { xPercent: 100, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            end: "bottom 30%",
            scrub: 1,
          },
        }
      );

      // local comes from Bottom
      gsap.fromTo(
        localRef.current,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 0.8,
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );

      // premium comes from Top
      gsap.fromTo(
        premiumRef.current,
        { yPercent: -100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-joy-dark py-24 px-6 md:px-12 flex flex-col justify-center overflow-hidden z-20 border-t border-joy-gold/10"
    >
      {/* Dynamic Background Design Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-joy-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Label */}
      <div className="text-center mb-12 relative z-10">
        <span className="text-joy-gold font-sans text-xs uppercase tracking-widest font-black">
          Our Philosophy
        </span>
        <h3 className="font-serif text-2xl md:text-4xl text-joy-cream mt-2 font-light italic">
          Crafting Pure Taste
        </h3>
      </div>

      {/* Giant Typography Words */}
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center justify-center space-y-6 md:space-y-10 relative z-10 select-none">
        {/* FRESH (left slide, gold filled) */}
        <div
          ref={freshRef}
          className="font-serif text-7xl md:text-[10rem] lg:text-[12rem] font-black text-joy-gold leading-none tracking-tighter"
        >
          FRESH
        </div>

        {/* ORGANIC (right slide, white outline) */}
        <div
          ref={organicRef}
          className="font-serif text-7xl md:text-[10rem] lg:text-[12rem] font-black text-transparent [-webkit-text-stroke:1.5px_#F8F5EF] leading-none tracking-tighter"
        >
          ORGANIC
        </div>

        {/* LOCAL (bottom slide, cream filled) */}
        <div
          ref={localRef}
          className="font-serif text-7xl md:text-[10rem] lg:text-[12rem] font-black text-joy-cream leading-none tracking-tighter"
        >
          LOCAL
        </div>

        {/* PREMIUM (top slide, gold outline) */}
        <div
          ref={premiumRef}
          className="font-serif text-7xl md:text-[10rem] lg:text-[12rem] font-black text-transparent [-webkit-text-stroke:1.5px_#C8A46A] leading-none tracking-tighter"
        >
          PREMIUM
        </div>
      </div>
    </div>
  );
}
