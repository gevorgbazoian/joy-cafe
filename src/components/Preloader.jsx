import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const jRef = useRef(null);
  const oRef = useRef(null);
  const yRef = useRef(null);

  useEffect(() => {
    // Lock Lenis scroll
    if (window.lenis) {
      window.lenis.stop();
    } else {
      document.body.style.overflow = "hidden";
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // Unlock Lenis scroll
        if (window.lenis) {
          window.lenis.start();
        } else {
          document.body.style.overflow = "";
        }
        if (onComplete) onComplete();
      },
    });

    // Sequence J -> JO -> JOY -> Letter-spacing expansion -> Fade/Slide Up
    tl.to(jRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" })
      .to(oRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" })
      .to(yRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" })
      .to([jRef.current, oRef.current, yRef.current], {
        color: "#C8A46A",
        duration: 0.4,
        ease: "power1.inOut"
      })
      .to(containerRef.current, {
        clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
        duration: 1.0,
        ease: "power4.inOut",
      }, "+=0.3");

    return () => {
      // Ensure page is unlocked if component unmounts early
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full bg-joy-dark z-[9999] flex items-center justify-center overflow-hidden"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
    >
      <div className="font-serif text-6xl md:text-9xl font-black tracking-widest text-joy-cream flex select-none">
        <span ref={jRef} className="opacity-0 inline-block translate-y-4">
          J
        </span>
        <span ref={oRef} className="opacity-0 inline-block translate-y-4">
          O
        </span>
        <span ref={yRef} className="opacity-0 inline-block translate-y-4">
          Y
        </span>
      </div>
    </div>
  );
}
