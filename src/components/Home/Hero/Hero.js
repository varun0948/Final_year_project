import "./Hero.css";

import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroSearch from "./HeroSearch";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <HeroContent />

        <HeroImage />
      </div>

      <HeroSearch />
    </section>
  );
}

export default Hero;
