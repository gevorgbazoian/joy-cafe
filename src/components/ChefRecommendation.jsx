import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHEF_RECOMMENDATION } from "../utils/constants";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function ChefRecommendation() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    // Scroll reveal entry for the recommendation section
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xc = rect.width / 2;
    const yc = rect.height / 2;

    // Calculate rotation angle (max 12deg)
    const rotateX = -(y - yc) / (rect.height / 24);
    const rotateY = (x - xc) / (rect.width / 24);

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      ease: "power2.out",
      duration: 0.3,
    });

    // Move the glow center to follow the mouse
    gsap.to(glow, {
      left: x,
      top: y,
      opacity: 0.6,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      ease: "power3.out",
      duration: 0.6,
    });

    gsap.to(glow, {
      opacity: 0,
      scale: 0.5,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-joy-dark py-24 px-6 md:px-12 z-20 border-b border-joy-gold/10"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-2">
            Highly Recommended
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-joy-cream">
            CHEF'S SIGNATURE
          </h2>
        </div>

        {/* 3D Tilt Wrapper */}
        <div
          className="tilt-glow-container w-full max-w-4xl cursor-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={cardRef}
            className="tilt-glow-card relative bg-zinc-950/60 border border-joy-gold/20 flex flex-col md:flex-row overflow-hidden shadow-2xl rounded-none select-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Hover Glow Layer */}
            <div
              ref={glowRef}
              className="absolute w-80 h-80 bg-joy-gold/20 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-0 scale-50 z-0"
            />

            {/* Dish Image */}
            <div className="w-full md:w-1/2 h-80 md:h-[450px] overflow-hidden relative z-10">
              <img
                src={CHEF_RECOMMENDATION.image}
                alt={CHEF_RECOMMENDATION.name}
                className="w-full h-full object-cover"
                style={{ transform: "translateZ(30px)" }}
              />
              <div className="absolute inset-0 bg-joy-dark/10" />
            </div>

            {/* Dish Info */}
            <div
              className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10"
              style={{ transform: "translateZ(50px)" }}
            >
              <span className="text-joy-gold font-serif italic text-lg mb-2 block">
                Chef's Masterpiece
              </span>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-joy-cream mb-4">
                {CHEF_RECOMMENDATION.name}
              </h3>
              <p className="font-sans text-sm md:text-base text-joy-cream/70 leading-relaxed mb-6">
                {CHEF_RECOMMENDATION.description}
              </p>
              <div className="flex items-center justify-between border-t border-joy-cream/10 pt-6">
                <span className="font-serif text-2xl md:text-3xl font-black text-joy-gold">
                  {CHEF_RECOMMENDATION.price}
                </span>
                <Link
                  to="/reservation"
                  className="px-6 py-3 bg-joy-gold text-joy-dark font-sans text-xs uppercase tracking-widest font-black hover:bg-joy-cream hover:text-joy-dark transition-colors duration-300"
                  data-cursor="reserve"
                >
                  Order Recommendation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
