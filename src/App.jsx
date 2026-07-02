import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Reservation from "./pages/Reservation";
import Events from "./pages/Events";
import Location from "./pages/Location";
import useLenis from "./hooks/useLenis";

// Scroll Restoration for Lenis and Browser on Route Change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return null;
}

function AppContent() {
  // Initialize Lenis smooth scroll
  useLenis();

  return (
    <div className="relative min-h-screen bg-joy-dark text-joy-cream selection:bg-joy-gold selection:text-joy-dark">
      {/* Custom Cursor Overlay */}
      <CustomCursor />

      {/* Floating Sticky Navigation Bar */}
      <Navbar />

      {/* Page Routing */}
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/events" element={<Events />} />
          <Route path="/location" element={<Location />} />
        </Routes>
      </main>

      {/* Cinematic Reveal Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
