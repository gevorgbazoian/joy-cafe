import { useState } from "react";
import Preloader from "../components/Preloader";
import Hero from "../components/Hero";
import SignatureSlider from "../components/SignatureSlider";
import Ingredients from "../components/Ingredients";
import Experience from "../components/Experience";
import AnimatedNumbers from "../components/AnimatedNumbers";
import ChefRecommendation from "../components/ChefRecommendation";
import Gallery from "../components/Gallery";
import EventsPreview from "../components/EventsPreview";
import ReservationCTA from "../components/ReservationCTA";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <div className={`${loading ? "opacity-0" : "opacity-100 transition-opacity duration-1000"} w-full`}>
        <Hero />
        <SignatureSlider />
        <Ingredients />
        <Experience />
        <AnimatedNumbers />
        <ChefRecommendation />
        <Gallery />
        <EventsPreview />
        <ReservationCTA />
      </div>
    </>
  );
}
