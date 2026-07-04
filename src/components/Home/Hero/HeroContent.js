import { Typewriter } from "react-simple-typewriter";
import Button from "../../UI/Button/Button";

function HeroContent() {
  return (
    <div className="hero-content">

      <span className="hero-badge">
        🌍 Trusted by 50,000+ Travelers
      </span>

      <h1>
        Discover Your
        <br />

        <span className="typing-text">

          <Typewriter
            words={[
              "Dream Vacation",
              "Luxury Hotels",
              "Mountain Adventures",
              "Beach Escapes",
              "Road Trips",
              "Weekend Getaways"
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1800}
          />

        </span>

      </h1>

      <p>
        Book unforgettable trips, luxury hotels,
        curated experiences and discover beautiful
        destinations around the world with TravelNest.
      </p>

      <div className="hero-buttons">

        <Button className="button-primary">
          Explore Now
        </Button>

        <Button className="button-outline">
          Watch Video
        </Button>

      </div>

    </div>
  );
}

export default HeroContent;