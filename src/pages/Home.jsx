import Hero from "../sections/Hero";
import About from "../sections/About";
import Heritage from "../sections/Heritage";
import Cacao from "../sections/Cacao";
import Activities from "../sections/Activities";
import PrawiraTani from "../sections/PrawiraTani";
import Documentation from "../sections/Documentation";
import Articles from "../sections/Articles";

export default function Home() {
  return (
    <div
      id="home"
      className="bg-gradient-to-b from-white via-[#F0FBF7] to-white min-h-screen"
    >
      <Hero />
      <About />
      <Heritage />
      <PrawiraTani />
      <Cacao />
      <Activities />
      <Articles />
      <Documentation />
    </div>
  );
}
