import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReveal from "../hooks/useReveal";

gsap.registerPlugin(ScrollTrigger);

const EVENTS_PAGE_DATA = [
  {
    id: "wedding",
    title: "Cinematic Weddings",
    subtitle: "Your Dream Union",
    description:
      "Celebrate your love in an atmosphere of ultimate elegance. From bespoke gourmet tasting menus designed by our executive chef to matching floral installations and custom seating, we turn your wedding into a cinematic masterpiece.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "birthday",
    title: "Luxury Birthdays",
    subtitle: "Celebrate Milestones",
    description:
      "Host a memorable birthday gathering with custom cakes, live music arrangements, and exclusive beverage pairings. Whether it is an intimate family dinner or a vibrant lounge evening, we craft it always with joy.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "business",
    title: "Executive Meetings",
    subtitle: "Polished Corporate Affairs",
    description:
      "Impress partners and team members alike with our private banqueting suites. Equipped with modern AV presentation systems, high-speed connection, and customized catering menus suited for formal luncheons or private dinners.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "private",
    title: "Exclusive Private Parties",
    subtitle: "Custom Dining Salons",
    description:
      "Reserve our entire salon or custom tasting rooms for absolute privacy. Perfect for family reunions, fine-dining wine pairings, and custom cocktail receptions tailored to your exact party size.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
];

function EventSection({ event, index }) {
  const sectionRef = useReveal({ y: 80, duration: 1.2 });
  const imgRef = useRef(null);

  useEffect(() => {
    // Parallax scroll effect on individual event section images
    const img = imgRef.current;
    if (!img) return;

    const anim = gsap.fromTo(
      img,
      { yPercent: -10 },
      {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: img,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={sectionRef}
      className={`flex flex-col ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse"
      } w-full min-h-[60vh] gap-12 items-center py-16 border-b border-joy-gold/10 last:border-b-0`}
    >
      {/* Image Block */}
      <div className="w-full lg:w-1/2 h-[350px] md:h-[450px] overflow-hidden relative border border-joy-gold/10">
        <img
          ref={imgRef}
          src={event.image}
          alt={event.title}
          className="w-full h-[120%] object-cover absolute top-0 left-0"
        />
        <div className="absolute inset-0 bg-joy-dark/15 pointer-events-none" />
      </div>

      {/* Text Details Block */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-4 px-2 md:px-6">
        <span className="text-joy-gold font-serif italic text-lg block">
          {event.subtitle}
        </span>
        <h3 className="font-serif text-3xl md:text-5xl font-bold text-joy-cream">
          {event.title}
        </h3>
        <p className="font-sans text-sm md:text-base text-joy-cream/70 leading-relaxed max-w-lg">
          {event.description}
        </p>
        <div className="pt-6">
          <Link
            to="/reservation"
            className="px-8 py-4 border border-joy-gold hover:bg-joy-gold text-joy-gold hover:text-joy-dark font-sans text-xs uppercase tracking-widest font-black transition-all duration-300"
            data-cursor="reserve"
          >
            Inquire Event
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <div className="w-full min-h-screen bg-joy-dark pt-32 pb-24 px-6 md:px-12 relative z-20">
      {/* Background design glow */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-joy-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Intro */}
        <div className="text-center mb-16 select-none">
          <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-2">
            Host with Us
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-black text-joy-cream mb-4">
            MEMORABLE OCCASIONS
          </h2>
          <p className="font-sans text-xs md:text-sm text-joy-cream/50 uppercase tracking-wider max-w-md mx-auto">
            Gourmet Catering • Exquisite Settings • Dedicated Service
          </p>
        </div>

        {/* List of Large Event Rows */}
        <div className="space-y-16">
          {EVENTS_PAGE_DATA.map((event, index) => (
            <EventSection key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
