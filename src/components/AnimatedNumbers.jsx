import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Counter({ end, duration = 1.8, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const anim = gsap.to(obj, {
      val: end,
      duration: duration,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
      onUpdate: () => {
        setCount(Math.floor(obj.val));
      },
    });

    return () => {
      anim.kill();
    };
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function TimeCounter({ startHour, endHour, duration = 1.8 }) {
  const [startVal, setStartVal] = useState(0);
  const [endVal, setEndVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { start: 0, end: 0 };
    const anim = gsap.to(obj, {
      start: startHour,
      end: endHour,
      duration: duration,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
      onUpdate: () => {
        setStartVal(Math.floor(obj.start));
        setEndVal(Math.floor(obj.end));
      },
    });

    return () => {
      anim.kill();
    };
  }, [startHour, endHour, duration]);

  const formatTime = (val) => {
    return `${val < 10 ? "0" + val : val}:00`;
  };

  return (
    <span ref={ref}>
      {formatTime(startVal)} – {formatTime(endVal)}
    </span>
  );
}

export default function AnimatedNumbers() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Reveal container elements
    gsap.fromTo(
      sectionRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full bg-joy-dark py-20 border-t border-b border-joy-gold/10 z-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {/* Stat 1 */}
        <div className="flex flex-col items-center justify-center space-y-2 border-b md:border-b-0 md:border-r border-joy-gold/10 pb-8 md:pb-0">
          <span className="font-serif text-5xl md:text-7xl font-black text-joy-gold">
            <Counter end={17} suffix="+" />
          </span>
          <span className="font-sans text-xs uppercase tracking-widest text-joy-cream/50 font-bold">
            Signature Dishes
          </span>
        </div>

        {/* Stat 2 */}
        <div className="flex flex-col items-center justify-center space-y-2 border-b md:border-b-0 md:border-r border-joy-gold/10 pb-8 md:pb-0">
          <span className="font-serif text-4xl md:text-6xl font-black text-joy-gold">
            <TimeCounter startHour={10} endHour={22} />
          </span>
          <span className="font-sans text-xs uppercase tracking-widest text-joy-cream/50 font-bold">
            Every Day Open Hours
          </span>
        </div>

        {/* Stat 3 */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <span className="font-serif text-5xl md:text-7xl font-black text-joy-gold">
            <Counter end={100} suffix="%" />
          </span>
          <span className="font-sans text-xs uppercase tracking-widest text-joy-cream/50 font-bold">
            Fresh Ingredients
          </span>
        </div>
      </div>
    </div>
  );
}
