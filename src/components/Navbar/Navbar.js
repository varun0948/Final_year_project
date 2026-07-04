import { Link } from "react-router-dom";
import Container from "../UI/Container/Container";
import "./Navbar.css";
import Button from "../UI/Button/Button";

function Navbar() {
  return (
    <header className="navbar">
      <Container>
        <div className="navbar-container">
          <div className="logo">
            <Link to="/">TravelNest</Link>
          </div>

          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/trips">Trips</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="nav-actions">
            <Link to="/auth">
              <Button className="button-primary">Login</Button>
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
