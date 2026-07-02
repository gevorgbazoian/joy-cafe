import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENTS_DATA } from "../utils/constants";

gsap.registerPlugin(ScrollTrigger);

export default function EventsPreview() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Scroll reveal on event cards
    const cards = el.querySelectorAll(".event-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full bg-joy-dark py-24 px-6 md:px-12 z-20 border-b border-joy-gold/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-2">
            Curated Gatherings
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-joy-cream">
            EVENTS & CELEBRATIONS
          </h2>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {EVENTS_DATA.map((event) => (
            <div
              key={event.id}
              className="event-card group relative h-[450px] overflow-hidden border border-joy-gold/10 bg-zinc-950 flex flex-col justify-end p-6 cursor-none"
              data-cursor="view"
            >
              {/* Background Cover Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-joy-dark via-joy-dark/70 to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              </div>

              {/* Card Details */}
              <div className="relative z-20 transition-transform duration-300 transform translate-y-8 group-hover:translate-y-0">
                <h3 className="font-serif text-2xl font-bold text-joy-cream mb-3 group-hover:text-joy-gold transition-colors duration-300">
                  {event.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-joy-cream/70 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 duration-500 mb-6">
                  {event.description}
                </p>
                <Link
                  to="/events"
                  className="inline-flex items-center text-joy-gold hover:text-joy-cream text-xs uppercase tracking-widest font-black transition-colors duration-300 border-b border-joy-gold/30 pb-1"
                >
                  Learn More
                </Link>
              </div>

              {/* Top Accent Gold Border (Hover Reveal) */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-joy-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
