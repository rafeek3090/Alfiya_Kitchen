import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import DishCard from './DishCard';
import MenuTabs from './MenuTabs';
import {
  menuCategories,
  menuItems,
  menuNotice,
  restaurantInfo,
} from '../data/restaurant';
import './MenuBook.css';

const pageVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 70 : -70,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    rotateY: direction > 0 ? -70 : 70,
    opacity: 0,
    scale: 0.98,
  }),
};

export default function MenuBook({ selectedQuantities, onAddDish }) {
  const [viewMode, setViewMode] = useState('book'); // 'book' | 'list'
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalPages = menuCategories.length;
  const currentCategory = menuCategories[pageIndex];
  const currentDishes = menuItems.filter(
    (item) => item.category === currentCategory
  );
  const leadDish = currentDishes[0];

  const turnPage = (nextIndex) => {
    if (nextIndex < 0 || nextIndex >= totalPages || nextIndex === pageIndex) {
      return;
    }
    setDirection(nextIndex > pageIndex ? 1 : -1);
    setPageIndex(nextIndex);
  };

  const handleBookKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      turnPage(pageIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      turnPage(pageIndex - 1);
    }
  };

  return (
    <section
      id="menu-book"
      className="section section--soft menu-book-section"
      aria-labelledby="menu-book-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Full menu</p>
            <h2 id="menu-book-heading" className="section-title">
              Browse the menu book
            </h2>
            <p className="section-subtitle">{menuNotice}</p>
          </div>

          <div
            className="menu-view-switch"
            role="group"
            aria-label="Menu display mode"
          >
            <button
              type="button"
              className={`menu-view-switch__btn${viewMode === 'book' ? ' menu-view-switch__btn--active' : ''}`}
              aria-pressed={viewMode === 'book'}
              onClick={() => setViewMode('book')}
            >
              Book view
            </button>
            <button
              type="button"
              className={`menu-view-switch__btn${viewMode === 'list' ? ' menu-view-switch__btn--active' : ''}`}
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              List view
            </button>
          </div>
        </div>

        {viewMode === 'book' ? (
          <div className="book-shell" onKeyDown={handleBookKeyDown}>
            <div className="book-perspective">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentCategory}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="book-spread"
                >
                  {/* Left Chapter Page */}
                  <div className="book-page book-page--cover">
                    <div className="book-page__meta">
                      <span className="book-page__num">
                        Page 0{pageIndex + 1} / 0{totalPages}
                      </span>
                      <span className="hero-badge hero-badge--sample">
                        Sample menu
                      </span>
                    </div>

                    <h3 className="book-page__chapter">{currentCategory}</h3>
                    <p className="book-page__intro">
                      Sample {currentCategory.toLowerCase()} prepared fresh to
                      show the layout and pricing in {restaurantInfo.currency}.
                    </p>

                    {leadDish && (
                      <div className="book-page__art">
                        <img
                          src={leadDish.image}
                          alt={leadDish.name}
                          loading="lazy"
                          className="book-page__img"
                        />
                        <span className="book-page__art-label">
                          Featured sample · {leadDish.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Spine */}
                  <div className="book-spine" aria-hidden="true" />

                  {/* Right Dish List Page */}
                  <div className="book-page book-page--dishes">
                    <ul className="book-dishes">
                      {currentDishes.map((dish) => {
                        const qty = selectedQuantities?.[dish.id] || 0;
                        return (
                          <li key={dish.id} className="book-dish">
                            <div className="book-dish__top">
                              <div className="book-dish__title-group">
                                <span className="book-dish__name">
                                  {dish.name}
                                </span>
                                <span
                                  className={`dish-card__dietary dish-card__dietary--${dish.dietary}`}
                                >
                                  {dish.dietary === 'non-veg' ? 'Non-veg' : 'Veg'}
                                </span>
                              </div>
                              <span className="book-dish__price">
                                {restaurantInfo.currency}
                                {dish.price}
                              </span>
                            </div>

                            <div className="book-dish__bottom">
                              <p className="book-dish__desc">
                                {dish.description} · {dish.spiceLabel}
                              </p>
                              {onAddDish && (
                                <button
                                  type="button"
                                  className="book-dish__add"
                                  onClick={() => onAddDish(dish.id)}
                                >
                                  {qty > 0 ? `On plate (${qty}) +` : '+ Add'}
                                </button>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="book-controls">
              <button
                type="button"
                className="btn btn--outline-plum"
                disabled={pageIndex === 0}
                onClick={() => turnPage(pageIndex - 1)}
              >
                ← Previous page
              </button>

              <div className="book-dots" role="tablist" aria-label="Book pages">
                {menuCategories.map((cat, idx) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={idx === pageIndex}
                    className={`book-dot${idx === pageIndex ? ' book-dot--active' : ''}`}
                    onClick={() => turnPage(idx)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn btn--plum"
                disabled={pageIndex === totalPages - 1}
                onClick={() => turnPage(pageIndex + 1)}
              >
                Next page →
              </button>
            </div>
          </div>
        ) : (
          <div className="menu-list-box">
            <MenuTabs
              categories={menuCategories}
              items={menuItems}
              notice={null}
            />
            <div className="menu-list-fallback-note">
              {menuItems.slice(0, 0).map((d) => (
                <DishCard key={d.id} dish={d} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
