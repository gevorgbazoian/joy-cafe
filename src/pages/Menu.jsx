import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { MENU_CATEGORIES, MENU_ITEMS } from "../utils/constants";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("breakfast");
  const [displayedItems, setDisplayedItems] = useState(MENU_ITEMS.breakfast);
  const cardsContainerRef = useRef(null);
  const isFirstRender = useRef(true);

  // Effect 1: Trigger Exit Animation on Category change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = cardsContainerRef.current;
    if (!container) return;

    const cards = container.children;
    if (cards.length === 0) {
      setDisplayedItems(MENU_ITEMS[activeCategory]);
      return;
    }

    // Animate out: fade -> slide (down) -> scale (down)
    gsap.to(cards, {
      opacity: 0,
      y: 40,
      scale: 0.9,
      duration: 0.35,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => {
        // Update items only after the old ones have animated out
        setDisplayedItems(MENU_ITEMS[activeCategory]);
      },
    });
  }, [activeCategory]);

  // Effect 2: Trigger Entry Animation when displayed items update
  useEffect(() => {
    const container = cardsContainerRef.current;
    if (!container) return;

    const cards = container.children;
    if (cards.length === 0) return;

    // Animate in: fade -> slide (up) -> scale (up)
    gsap.fromTo(
      cards,
      { opacity: 0, y: -40, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "power3.out",
      }
    );
  }, [displayedItems]);

  return (
    <div className="w-full min-h-screen bg-joy-dark pt-32 pb-24 px-6 md:px-12 relative z-20">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-joy-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 relative z-10">
        {/* Left Side: Sticky Categories Column */}
        <div className="w-full md:w-1/4 md:sticky md:top-28 h-fit md:h-[calc(100vh-140px)] z-30">
          <div className="md:border-l border-joy-gold/20 md:pl-6 py-2">
            <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-4 md:mb-6">
              Menu Categories
            </span>

            {/* Mobile horizontal scroller / Desktop vertical stack */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 gap-2 md:gap-4 no-scrollbar scroll-smooth">
              {MENU_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`font-serif text-lg md:text-2xl text-left whitespace-nowrap md:whitespace-normal py-1 px-4 md:px-0 transition-all duration-300 font-bold border md:border-0 rounded-full md:rounded-none ${
                      isActive
                        ? "text-joy-gold border-joy-gold bg-joy-gold/10 md:bg-transparent md:translate-x-2"
                        : "text-joy-cream/50 border-joy-cream/10 hover:text-joy-cream hover:border-joy-cream/30"
                    }`}
                    data-cursor="menu"
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Dish Cards Grid */}
        <div className="w-full md:w-3/4">
          <div
            ref={cardsContainerRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {displayedItems.map((item, index) => (
              <div
                key={index}
                className="group/card relative bg-zinc-950/60 border border-joy-gold/15 flex flex-col overflow-hidden shadow-xl"
              >
                {/* Dish Photo */}
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-750 group-hover/card:scale-105"
                  />
                  <div className="absolute inset-0 bg-joy-dark/10" />

                  {/* Price Tag Overlay */}
                  <div className="absolute top-4 right-4 bg-joy-dark border border-joy-gold px-3 py-1 text-joy-gold font-serif text-sm font-bold shadow-md">
                    {item.price}
                  </div>
                </div>

                {/* Dish Details */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-joy-cream mb-2 group-hover/card:text-joy-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-joy-cream/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Left accent hover indicator */}
                <div className="absolute left-0 top-0 h-full w-[2px] bg-joy-gold scale-y-0 group-hover/card:scale-y-100 transition-transform duration-300 origin-top" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
