import Hero from "./components/Hero";
import Services from "./components/Services";
import Barbers from "./components/Barbers";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import CTA from "./components/CTA";
function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0b0c] text-white">
      <Hero />
      <Services />
      <Barbers />
      <Reviews />
      <Location />
      <CTA />
    </div>
  );
}
export default App;