import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useLenis() {
  useEffect(() => {
    // Only initialize on desktop/fine-pointer devices for the smoothest experience
    // or globally depending on preference. Here we initialize globally for premium feel.
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Synchronize ScrollTrigger with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    // Hook Lenis into GSAP ticker
    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);

    // Stop lag smoothing for exact sync
    gsap.ticker.lagSmoothing(0);

    // Save lenis instance globally for scroll control (e.g. preloader)
    window.lenis = lenis;

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
      window.lenis = null;
    };
  }, []);
}
