import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { menuItems, restaurantInfo } from '../data/restaurant';
import './Hero.css';

const heroDishes = menuItems.filter((item) => item.heroFeatured);

function ChilliIcon({ filled }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`hero-spice__icon${filled ? ' hero-spice__icon--filled' : ''}`}
    >
      <path
        d="M16.5 4.5c1 1.4.8 3.1-.3 4.2"
        stroke="#76518A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M15.6 8.2c2.4 1.2 3.1 4.4 1.5 7.7-1.6 3.3-5.6 5.4-10.1 4.7-1.8-.3-2.6-1.4-1.3-2.3 2.5-1.7 4.4-4 5.5-7 .6-1.7 2.2-4.1 4.4-3.1Z"
        fill={filled ? '#5B2A5C' : 'rgba(245,235,221,0.16)'}
        stroke={filled ? '#D9A52F' : 'rgba(245,235,221,0.35)'}
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);

  const count = heroDishes.length;
  const angleStep = 360 / count;
  const activeDish = heroDishes[activeIndex];

  const selectDish = (nextIndex) => {
    const normalized = ((nextIndex % count) + count) % count;
    if (normalized === activeIndex) return;

    let delta = normalized - activeIndex;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;

    setActiveIndex(normalized);
    setRotationDeg((prev) => prev - delta * angleStep);
  };

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectDish(activeIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectDish(activeIndex - 1);
    }
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Sample thali showcase
          </p>

          <h1 id="hero-heading" className="hero__title">
            {restaurantInfo.heroHeadline.map((line, index) => (
              <span key={index} className="hero__title-line">
                {line}
              </span>
            ))}
          </h1>

          <p className="hero__subtitle">{restaurantInfo.tagline}</p>

          <div className="hero__actions">
            <a href="#build-thali" className="btn btn--gold">
              Build your thali
            </a>
            <Link to="/menu" className="btn btn--outline-gold-dark">
              See full menu
            </Link>
          </div>

          <div className="hero__controls" aria-label="Thali dish selector">
            <button
              type="button"
              className="hero__nav-btn"
              onClick={() => selectDish(activeIndex - 1)}
              aria-label="Previous dish on thali"
            >
              <span aria-hidden="true">←</span>
            </button>

            <div className="hero__dots" role="tablist" aria-label="Featured thali dishes">
              {heroDishes.map((dish, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Inspect ${dish.name}`}
                    className={`hero__dot${isSelected ? ' hero__dot--active' : ''}`}
                    onClick={() => selectDish(idx)}
                  >
                    {dish.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="hero__nav-btn"
              onClick={() => selectDish(activeIndex + 1)}
              aria-label="Next dish on thali"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          className="hero__stage"
          onKeyDown={handleStageKeyDown}
          aria-roledescription="interactive rotating thali platter"
        >
          {/* Top callouts flanking / crowning the rotating thali */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeDish.id}-meta`}
              className="hero-callout hero-callout--top"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              aria-live="polite"
            >
              <div className="hero-callout__primary">
                <div className="hero-callout__badges">
                  <span className="hero-badge hero-badge--sample">Sample</span>
                  <span
                    className={`hero-badge hero-badge--${activeDish.dietary}`}
                  >
                    {activeDish.dietary === 'non-veg' ? 'Non-veg' : 'Veg'}
                  </span>
                </div>
                <h2 className="hero-callout__name">{activeDish.name}</h2>
              </div>

              <div className="hero-callout__stats">
                <div className="hero-callout__price">
                  <span className="hero-callout__stat-label">Price</span>
                  <span className="hero-callout__stat-value">
                    {restaurantInfo.currency}
                    {activeDish.price}
                  </span>
                </div>

                <div className="hero-spice">
                  <span className="hero-callout__stat-label">
                    {activeDish.spiceLabel}
                  </span>
                  <div
                    className="hero-spice__meter"
                    aria-label={`Spice level ${activeDish.spiceLevel} out of 3: ${activeDish.spiceLabel}`}
                  >
                    {[1, 2, 3].map((level) => (
                      <ChilliIcon
                        key={level}
                        filled={level <= activeDish.spiceLevel}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Centerpiece Rotating Round Thali */}
          <div className="thali-wrap">
            <motion.div
              className="thali-plate"
              animate={{ rotate: rotationDeg }}
              transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.9 }}
            >
              <div className="thali-plate__inner-rim" aria-hidden="true" />

              {/* Decorative center naan / roti */}
              <div className="thali-center" aria-hidden="true">
                <div className="thali-center__roti">
                  <span className="thali-center__spot thali-center__spot--1" />
                  <span className="thali-center__spot thali-center__spot--2" />
                  <span className="thali-center__spot thali-center__spot--3" />
                </div>
              </div>

              {/* Dish bowls around the platter */}
              {heroDishes.map((dish, idx) => {
                const angleRad = ((idx * angleStep - 90) * Math.PI) / 180;
                // Orbit radius as percentage of plate width (35.5% keeps bowls comfortably inside rim)
                const xPct = 50 + Math.cos(angleRad) * 34.5;
                const yPct = 50 + Math.sin(angleRad) * 34.5;
                const isSelected = idx === activeIndex;

                return (
                  <div
                    key={dish.id}
                    className={`thali-slot${isSelected ? ' thali-slot--active' : ''}`}
                    style={{
                      left: `${xPct}%`,
                      top: `${yPct}%`,
                    }}
                  >
                    <motion.button
                      type="button"
                      className={`thali-bowl${isSelected ? ' thali-bowl--active' : ''}`}
                      onClick={() => selectDish(idx)}
                      aria-pressed={isSelected}
                      aria-label={`${dish.name}, ${restaurantInfo.currency}${dish.price}, ${dish.spiceLabel}`}
                      animate={{
                        rotate: -rotationDeg,
                        scale: isSelected ? 1.2 : 0.94,
                      }}
                      whileHover={{ scale: isSelected ? 1.24 : 1.04 }}
                      whileTap={{ scale: isSelected ? 1.14 : 0.96 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="thali-bowl__img"
                      />
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Bottom ingredients & description card around the thali */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeDish.id}-ingredients`}
              className="hero-callout hero-callout--bottom"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <p className="hero-callout__desc">{activeDish.description}</p>
              <div className="hero-ingredients">
                <span className="hero-ingredients__label">Ingredients</span>
                <ul className="hero-ingredients__list">
                  {activeDish.ingredients.map((ing) => (
                    <li key={ing} className="hero-ingredients__chip">
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
