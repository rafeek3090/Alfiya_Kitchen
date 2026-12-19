import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Hero from '../components/Hero';
import ThaliBuilder from '../components/ThaliBuilder';
import CravingPicker from '../components/CravingPicker';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import VisitInfo from '../components/VisitInfo';
import { pagesMeta, storyContent } from '../data/restaurant';
import './HomePage.css';

const ExpandingGallery = lazy(() => import('../components/ExpandingGallery'));
const MenuBook = lazy(() => import('../components/MenuBook'));
const TableBooking = lazy(() => import('../components/TableBooking'));
const ShowcaseCarousels = lazy(() => import('../components/ShowcaseCarousels'));

function SectionFallback({ label }) {
  return (
    <div className="section">
      <div className="container">
        <div className="section-fallback" role="status">
          Loading {label}…
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  // Shared selected dish quantities across Build Your Thali, Cravings, Menu Book, and Table Booking
  const [selectedQuantities, setSelectedQuantities] = useState({});

  const addDish = (dishId) => {
    setSelectedQuantities((prev) => ({
      ...prev,
      [dishId]: (prev[dishId] || 0) + 1,
    }));
  };

  const removeDish = (dishId) => {
    setSelectedQuantities((prev) => {
      const current = prev[dishId] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[dishId];
        return next;
      }
      return { ...prev, [dishId]: current - 1 };
    });
  };

  const clearDishes = () => {
    setSelectedQuantities({});
  };

  return (
    <>
      <PageMeta
        title={pagesMeta.home.title}
        description={pagesMeta.home.description}
      />

      {/* 1. Interactive Rotating Thali Hero */}
      <Hero />

      {/* 2. Build Your Thali */}
      <ThaliBuilder
        selectedQuantities={selectedQuantities}
        onAddDish={addDish}
        onRemoveDish={removeDish}
        onClear={clearDishes}
      />

      {/* 3. Craving Picker */}
      <CravingPicker
        selectedQuantities={selectedQuantities}
        onAddDish={addDish}
      />

      {/* 4. Expanding Photo Gallery */}
      <Suspense fallback={<SectionFallback label="photo gallery" />}>
        <ExpandingGallery />
      </Suspense>

      {/* 5. Menu as a Book + Simple List View */}
      <Suspense fallback={<SectionFallback label="menu book" />}>
        <MenuBook
          selectedQuantities={selectedQuantities}
          onAddDish={addDish}
        />
      </Suspense>

      {/* 6. Table Booking */}
      <Suspense fallback={<SectionFallback label="table booking" />}>
        <TableBooking
          selectedQuantities={selectedQuantities}
          onAddDish={addDish}
          onRemoveDish={removeDish}
        />
      </Suspense>

      {/* 7. Drinks & Specials Carousels */}
      <Suspense fallback={<SectionFallback label="drinks and specials" />}>
        <ShowcaseCarousels
          selectedQuantities={selectedQuantities}
          onAddDish={addDish}
        />
      </Suspense>

      {/* 8. Story & Visit Details (Footer renders in App shell) */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container home-story">
          <div className="home-story__text">
            <p className="section-eyebrow">{storyContent.eyebrow}</p>
            <h2 id="story-heading" className="section-title">
              {storyContent.title}
            </h2>
            <div className="home-story__paragraphs">
              {storyContent.shortParagraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
            <div className="home-story__cta">
              <Link to="/about" className="btn btn--plum">
                Read our story
              </Link>
            </div>
          </div>

          <div className="home-story__media">
            <PhotoPlaceholder
              src={storyContent.storyPhoto.src}
              alt={storyContent.storyPhoto.alt}
              caption={storyContent.storyPhoto.caption}
            />
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="visit-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="visit-heading" className="section-title">
              Visit us
            </h2>
            <Link to="/contact" className="btn btn--outline-plum">
              Directions &amp; details
            </Link>
          </div>

          <VisitInfo showMapLink={false} />
        </div>
      </section>
    </>
  );
}
