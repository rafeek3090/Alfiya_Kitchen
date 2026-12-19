import { Link, useLocation } from 'react-router-dom';
import './MobileDock.css';

export default function MobileDock() {
  const { pathname } = useLocation();

  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <Link
        to="/menu"
        aria-current={pathname === '/menu' ? 'page' : undefined}
        className="btn btn--gold mobile-dock__btn"
      >
        Menu
      </Link>
      <Link
        to="/contact"
        aria-current={pathname === '/contact' ? 'page' : undefined}
        className="btn btn--outline-gold-light mobile-dock__btn"
      >
        Visit us
      </Link>
    </nav>
  );
}

