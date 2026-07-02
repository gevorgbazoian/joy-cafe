import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ReservationCTA() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const arrowRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Scroll reveal entry
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }
    )
      .fromTo(
        arrowRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" },
        "-=0.4"
      )
      .fromTo(
        buttonRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.2"
      );

    // Pulse arrow
    gsap.to(arrowRef.current, {
      y: 6,
      repeat: -1,
      yoyo: true,
      duration: 0.8,
      ease: "power1.inOut",
    });

    // Magnetic CTA Button
    const button = buttonRef.current;
    if (button) {
      const handleMouseMove = (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      };

      button.addEventListener("mousemove", handleMouseMove);
      button.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        button.removeEventListener("mousemove", handleMouseMove);
        button.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-joy-dark py-28 px-6 md:px-12 flex flex-col items-center justify-center text-center z-20 border-b border-joy-gold/10"
    >
      {/* Subtle background glow */}
      <div className="absolute w-96 h-96 bg-joy-gold/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-2xl flex flex-col items-center space-y-6 select-none">
        <h2
          ref={titleRef}
          className="font-serif text-4xl md:text-6xl font-black text-joy-cream leading-tight"
        >
          Reserve Your Table
        </h2>

        {/* Down Arrow */}
        <div
          ref={arrowRef}
          className="text-joy-gold text-2xl font-bold my-2"
        >
          ↓
        </div>

        {/* Giant Interactive Book Now Button */}
        <div className="inline-block pt-4">
          <Link
            ref={buttonRef}
            to="/reservation"
            className="px-12 py-6 bg-transparent border-2 border-joy-gold text-joy-gold hover:bg-joy-gold hover:text-joy-dark font-sans text-sm uppercase tracking-widest font-black transition-all duration-300 rounded-none shadow-2xl block"
            data-cursor="reserve"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
