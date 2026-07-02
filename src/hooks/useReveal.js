import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A custom React hook to trigger an entry animation when an element is scrolled into view.
 * @param {Object} options Configuration options for GSAP animation and ScrollTrigger
 * @returns {React.RefObject} The React ref to attach to the element
 */
export default function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const delay = options.delay || 0;
    const duration = options.duration || 1.2;
    const yVal = options.y !== undefined ? options.y : 60;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: yVal },
        {
          opacity: 1,
          y: 0,
          duration: duration,
          delay: delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
            ...options.scrollTrigger,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [options]);

  return ref;
}
