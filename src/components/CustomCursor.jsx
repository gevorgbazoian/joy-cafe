import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    // Hide standard cursor globally on desktop
    const style = document.createElement("style");
    style.innerHTML = `
      @media (pointer: fine) {
        a, button, select, input, textarea, [role="button"], .interactive-element {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(style);

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Center the cursor initially off-screen
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2.out" });

    const onMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onMouseOver = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        const val = target.getAttribute("data-cursor");
        cursor.classList.add("hovering-link");
        cursor.textContent = val;
      }
    };

    const onMouseOut = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        cursor.classList.remove("hovering-link");
        cursor.textContent = "";
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      style.remove();
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor hidden md:flex pointer-events-none"
    />
  );
}
