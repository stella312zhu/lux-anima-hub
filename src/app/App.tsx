import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { CraftsmanshipSection } from "./components/CraftsmanshipSection";
import { DestinySection } from "./components/DestinySection";
import { PlatformSection } from "./components/PlatformSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      style={{
        background: "#080808",
        minHeight: "100vh",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CraftsmanshipSection />
      <DestinySection />
      <PlatformSection />
      <Footer />
    </div>
  );
}
