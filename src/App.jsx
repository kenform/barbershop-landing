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
      <Hero />
      <Services />
      <Barbers />
      <Reviews />
      <Location />
      <CTA />
      <Footer />
    </div>
  );
}
export default App;