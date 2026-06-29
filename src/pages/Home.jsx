import Hero from "../sections/Hero";
import About from "../sections/About";
import Heritage from "../sections/Heritage";
import Cacao from "../sections/Cacao";
import Activities from "../sections/Activities";
import Documentation from "../sections/Documentation";

export default function Home() {
  return (
    <div id="home" className="bg-gradient-to-b from-white via-[#F0FBF7] to-white min-h-screen">
      <Hero />
      <About />
      <Heritage />
      <Cacao />
      <Activities />
      <Documentation />
    </div>
  );
}

