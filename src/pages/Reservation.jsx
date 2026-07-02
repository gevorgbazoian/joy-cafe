import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { RESERVATION_VIDEO } from "../utils/constants";

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "19:00",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const containerRef = useRef(null);
  const formRef = useRef(null);
  const successRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // Fade in form and video initially
    gsap.fromTo(
      videoRef.current,
      { opacity: 0, scale: 1.1 },
      { opacity: 0.35, scale: 1, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo(
      formRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate server request
    setTimeout(() => {
      setIsSubmitting(false);

      // Animate form out
      gsap.to(formRef.current, {
        opacity: 0,
        y: -50,
        duration: 0.6,
        ease: "power3.in",
        onComplete: () => {
          setIsSubmitted(true);
        },
      });
    }, 1500);
  };

  // Triggered when isSubmitted becomes true
  useEffect(() => {
    if (!isSubmitted) return;

    // Animate success card in
    gsap.fromTo(
      successRef.current,
      { scale: 0.85, opacity: 0, y: 50 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.5)",
      }
    );

    // Animate individual details inside the success card
    const details = successRef.current.querySelectorAll(".success-detail");
    gsap.fromTo(
      details,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, delay: 0.4 }
    );
  }, [isSubmitted]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-joy-dark flex items-center justify-center pt-32 pb-24 px-6 z-20 overflow-hidden"
    >
      {/* Background Restaurant Video Loop */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none opacity-0"
      >
        <source src={RESERVATION_VIDEO} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-joy-dark via-joy-dark/80 to-joy-dark/95 z-10" />

      {/* Main Container */}
      <div className="w-full max-w-2xl relative z-20 flex justify-center">
        {!isSubmitted ? (
          /* Luxury Reservation Form */
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full bg-zinc-950/70 border border-joy-gold/25 p-8 md:p-12 shadow-2xl backdrop-blur-md opacity-0"
          >
            <div className="text-center mb-8">
              <span className="text-joy-gold text-xs uppercase tracking-widest font-black block mb-2">
                Private Dining
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-joy-cream">
                RESERVE A TABLE
              </h2>
            </div>

            <div className="space-y-6">
              {/* Name */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase tracking-wider text-joy-cream/70 font-semibold">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Full Name"
                  className="bg-joy-dark/60 border border-joy-gold/20 focus:border-joy-gold px-4 py-3 text-joy-cream text-sm outline-none transition-all duration-300 w-full rounded-none"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs uppercase tracking-wider text-joy-cream/70 font-semibold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +374 99 123456"
                  className="bg-joy-dark/60 border border-joy-gold/20 focus:border-joy-gold px-4 py-3 text-joy-cream text-sm outline-none transition-all duration-300 w-full rounded-none"
                />
              </div>

              {/* Grid: Guests, Date, Time */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Guests */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase tracking-wider text-joy-cream/70 font-semibold">
                    Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="bg-joy-dark/60 border border-joy-gold/20 focus:border-joy-gold px-4 py-3 text-joy-cream text-sm outline-none transition-all duration-300 w-full rounded-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num} className="bg-zinc-950">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase tracking-wider text-joy-cream/70 font-semibold">
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="bg-joy-dark/60 border border-joy-gold/20 focus:border-joy-gold px-4 py-3 text-joy-cream text-sm outline-none transition-all duration-300 w-full rounded-none"
                  />
                </div>

                {/* Time */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase tracking-wider text-joy-cream/70 font-semibold">
                    Time
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="bg-joy-dark/60 border border-joy-gold/20 focus:border-joy-gold px-4 py-3 text-joy-cream text-sm outline-none transition-all duration-300 w-full rounded-none"
                  >
                    {["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map((t) => (
                      <option key={t} value={t} className="bg-zinc-950">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-10 py-4 bg-joy-gold hover:bg-joy-cream text-joy-dark font-sans text-xs uppercase tracking-widest font-black transition-colors duration-300 disabled:bg-joy-gold/40 disabled:text-joy-dark/50"
              data-cursor={isSubmitting ? "wait" : "reserve"}
            >
              {isSubmitting ? "Requesting..." : "Confirm Reservation"}
            </button>
          </form>
        ) : (
          /* Luxury Success Card */
          <div
            ref={successRef}
            className="w-full bg-zinc-950/80 border-2 border-joy-gold p-8 md:p-12 text-center shadow-2xl backdrop-blur-md"
          >
            {/* Glowing gold checkmark circle */}
            <div className="w-20 h-20 border-2 border-joy-gold rounded-full flex items-center justify-center mx-auto mb-6 text-joy-gold text-4xl font-bold animate-pulse">
              ✓
            </div>

            <h3 className="font-serif text-3xl md:text-4xl font-bold text-joy-cream mb-4">
              RESERVATION CONFIRMED
            </h3>
            <p className="text-joy-cream/70 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
              We look forward to hosting you. A confirmation message has been
              sent to your phone.
            </p>

            {/* Reserved Details */}
            <div className="bg-joy-dark/60 border border-joy-gold/15 p-6 space-y-4 max-w-sm mx-auto text-left">
              <div className="success-detail flex justify-between border-b border-joy-cream/10 pb-2 text-xs md:text-sm">
                <span className="text-joy-cream/50">Guest Name:</span>
                <span className="text-joy-cream font-bold">{formData.name}</span>
              </div>
              <div className="success-detail flex justify-between border-b border-joy-cream/10 pb-2 text-xs md:text-sm">
                <span className="text-joy-cream/50">Number of Guests:</span>
                <span className="text-joy-cream font-bold">{formData.guests} Persons</span>
              </div>
              <div className="success-detail flex justify-between border-b border-joy-cream/10 pb-2 text-xs md:text-sm">
                <span className="text-joy-cream/50">Date:</span>
                <span className="text-joy-cream font-bold">{formData.date}</span>
              </div>
              <div className="success-detail flex justify-between text-xs md:text-sm">
                <span className="text-joy-cream/50">Arrival Time:</span>
                <span className="text-joy-cream font-bold">{formData.time}</span>
              </div>
            </div>

            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-8 text-joy-gold hover:text-joy-cream font-sans text-xs uppercase tracking-widest font-black transition-colors duration-300 border-b border-joy-gold/30 pb-1"
            >
              Book Another Table
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
