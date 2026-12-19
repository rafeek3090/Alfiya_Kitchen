import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  cravingCategories,
  menuItems,
  restaurantInfo,
} from '../data/restaurant';
import './CravingPicker.css';

export default function CravingPicker({ selectedQuantities, onAddDish }) {
  const [activeId, setActiveId] = useState(cravingCategories[0].id);
  const trackRef = useRef(null);

  const activeCraving =
    cravingCategories.find((c) => c.id === activeId) || cravingCategories[0];

  const matchingDishes = menuItems.filter((item) =>
    activeCraving.dishIds.includes(item.id)
  );

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 260,
      behavior: 'smooth',
    });
  };

  return (
    <section
      className="section section--soft cravings"
      aria-labelledby="craving-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Pick a mood</p>
            <h2 id="craving-heading" className="section-title">
              What are you craving?
            </h2>
          </div>

          <div className="cravings__arrows">
            <button
              type="button"
              className="cravings__arrow-btn"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll craving categories left"
            >
              ←
            </button>
            <button
              type="button"
              className="cravings__arrow-btn"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll craving categories right"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="cravings__track"
          role="tablist"
          aria-label="Craving categories"
        >
          {cravingCategories.map((craving) => {
            const isSelected = craving.id === activeId;
            return (
              <motion.button
                key={craving.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                whileTap={{ scale: 0.97 }}
                className={`craving-pill${isSelected ? ' craving-pill--active' : ''}`}
                onClick={() => setActiveId(craving.id)}
              >
                <span
                  className={`craving-pill__dot craving-pill__dot--${craving.accent}`}
                  aria-hidden="true"
                />
                <span className="craving-pill__text">
                  <span className="craving-pill__title">{craving.title}</span>
                  <span className="craving-pill__sub">{craving.subtitle}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCraving.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="cravings__results"
          >
            {matchingDishes.map((dish) => {
              const qty = selectedQuantities[dish.id] || 0;
              return (
                <article key={dish.id} className="craving-card">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="craving-card__img"
                  />
                  <div className="craving-card__body">
                    <div className="craving-card__meta">
                      <span className="sample-badge">Sample</span>
                      <span className="craving-card__cat">{dish.category}</span>
                    </div>
                    <h3 className="craving-card__title">{dish.name}</h3>
                    <p className="craving-card__desc">{dish.description}</p>
                    <div className="craving-card__footer">
                      <span className="craving-card__price">
                        {restaurantInfo.currency}
                        {dish.price}
                      </span>
                      <button
                        type="button"
                        className="btn btn--plum craving-card__btn"
                        onClick={() => onAddDish(dish.id)}
                      >
                        {qty > 0 ? `Added (${qty}) +` : '+ Add to thali'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
