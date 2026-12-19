import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { pagesMeta } from '../data/restaurant';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={pagesMeta.notFound.title}
        description={pagesMeta.notFound.description}
      />

      <section className="section not-found">
        <div className="container not-found__inner">
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <h1 className="section-title">We could not find that page</h1>
          <p className="not-found__text">
            The link may be out of date or typed slightly wrong. Head back to the
            home page or take a look at our menu.
          </p>
          <div className="not-found__actions">
            <Link to="/" className="btn btn--gold">
              Go to Home
            </Link>
            <Link to="/menu" className="btn btn--outline-plum">
              See the menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

