import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import VisitInfo from '../components/VisitInfo';
import { pagesMeta } from '../data/restaurant';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <>
      <PageMeta
        title={pagesMeta.contact.title}
        description={pagesMeta.contact.description}
      />

      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">Visit us</h1>
          <p className="page-header__subtitle">
            Walk in and pull up a chair. No reservations or online ordering.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Contact and location details">
        <div className="container">
          <VisitInfo showMapLink={true} />

          <div className="contact-note">
            <p className="contact-note__text">
              Hours, address, phone number, and map link can all be updated from{' '}
              <code>src/data/restaurant.js</code>.
            </p>
            <Link to="/menu" className="btn btn--gold">
              Browse the menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

