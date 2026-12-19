import { Link } from 'react-router-dom';
import { restaurantInfo } from '../data/restaurant';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {restaurantInfo.copyrightYear} {restaurantInfo.name}
        </p>

        <nav className="footer__nav" aria-label="Footer navigation">
          <Link to="/" className="footer__link">
            Home
          </Link>
          <Link to="/menu" className="footer__link">
            Menu
          </Link>
          <Link to="/about" className="footer__link">
            About
          </Link>
          <Link to="/contact" className="footer__link">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}

