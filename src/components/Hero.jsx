import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { HERO_VIDEOS } from "../utils/constants";

export default function Hero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const titleJRef = useRef(null);
  const titleORef = useRef(null);
  const titleYRef = useRef(null);
  const buttonRef = useRef(null);
  const arrowRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    // Timeline entry animations
    const tl = gsap.timeline({ delay: 1.0 });

    tl.fromTo(
      videoRef.current,
      { scale: 1.15, opacity: 0 },
      { scale: 1, opacity: 0.5, duration: 1.8, ease: "power3.out" }
    )
      .fromTo(
        taglineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
        "-=1.2"
      )
      .fromTo(
        [titleJRef.current, titleORef.current, titleYRef.current],
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, stagger: 0.2, ease: "power4.out" },
        "-=1.0"
      )
      .fromTo(
        buttonRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
        "-=0.6"
      )
      .fromTo(
        arrowRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );

    // Floating/bouncing arrow indicator
    gsap.to(arrowRef.current, {
      y: 12,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: "power1.inOut",
    });

    // Magnetic Button logic
    const button = buttonRef.current;
    if (button) {
      const handleMouseMove = (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
          x: x * 0.4,
          y: y * 0.4,
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.6,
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

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-joy-dark flex items-center justify-center overflow-hidden z-20"
    >
      {/* Background Cinematic Video Loop */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none opacity-0"
      >
        <source src={HERO_VIDEOS[0]} type="video/mp4" />
      </video>

      {/* Cinematic Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-joy-dark via-joy-dark/60 to-joy-dark/70 z-10" />

      {/* Hero Content */}
      <div className="relative z-20 text-center flex flex-col items-center max-w-4xl px-6 select-none">
        <span
          ref={taglineRef}
          className="text-joy-gold uppercase tracking-widest text-xs md:text-sm font-semibold mb-4 block"
        >
          Welcome to Joy Cafe
        </span>

        {/* Huge Cinematic Typography */}
        <h1 className="font-serif font-black leading-none tracking-tight flex flex-col mb-10 text-6xl md:text-[8rem] lg:text-[10rem] text-joy-cream">
          <span ref={titleJRef} className="opacity-0 block">
            ALWAYS
          </span>
          <span ref={titleORef} className="opacity-0 block italic text-joy-gold">
            WITH
          </span>
          <span ref={titleYRef} className="opacity-0 block">
            JOY
          </span>
        </h1>

        {/* Magnetic Reserve Button */}
        <div className="inline-block">
          <Link
            ref={buttonRef}
            to="/reservation"
            className="px-10 py-5 bg-joy-gold hover:bg-joy-cream text-joy-dark hover:text-joy-dark font-sans text-sm uppercase tracking-widest font-black transition-colors duration-300 rounded-none shadow-2xl block"
            data-cursor="reserve"
          >
            Reserve Table
          </Link>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div
        ref={arrowRef}
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer text-joy-cream/70 hover:text-joy-gold transition-colors duration-300"
        data-cursor="scroll"
      >
        <span className="font-sans text-[10px] uppercase tracking-widest mb-2 font-medium">
          Scroll
        </span>
        <span className="text-2xl font-bold">↓</span>
      </div>
    </div>
  );
}
