import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Barbers from "./components/Barbers";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0b0c] text-white">
      <Header />

      <main className="relative">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/[0.015] to-transparent" />

        <div className="relative">
          <Hero />

          <div className="border-t border-white/[0.04]" />
          <Services />

          <div className="border-t border-white/[0.04]" />
          <Barbers />

          <div className="border-t border-white/[0.04]" />
          <Reviews />

          <div className="border-t border-white/[0.04]" />
          <Location />

          <div className="border-t border-white/[0.04]" />
          <CTA />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
