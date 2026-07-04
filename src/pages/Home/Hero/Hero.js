import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <span className="hero-tag">Explore The World</span>

          <h1>
            Discover Amazing
            <br />
            Places Around
            <span> The World</span>
          </h1>

          <p>
            Book unforgettable trips, luxury hotels, and unique travel
            experiences with TravelNest.
          </p>

          <button>Explore Now</button>
        </div>

        <div className="hero-right">{/* Hero Image goes here */}</div>
      </div>
    </section>
  );
}

export default Hero;
