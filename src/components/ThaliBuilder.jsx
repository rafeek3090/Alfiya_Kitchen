import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  menuCategories,
  menuItems,
  menuNotice,
  restaurantInfo,
} from '../data/restaurant';
import './ThaliBuilder.css';

export default function ThaliBuilder({
  selectedQuantities,
  onAddDish,
  onRemoveDish,
  onClear,
}) {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);
  const [sizeSelections, setSizeSelections] = useState({});

  const categoryDishes = menuItems.filter(
    (item) => item.category === activeCategory
  );

  const chosenEntries = Object.entries(selectedQuantities)
    .filter(([, qty]) => qty > 0)
    .flatMap(([selectionKey, qty]) => {
      const separatorIndex = selectionKey.lastIndexOf(':');
      const dishId = separatorIndex >= 0
        ? selectionKey.slice(0, separatorIndex)
        : selectionKey;
      const sizeLabel = separatorIndex >= 0
        ? selectionKey.slice(separatorIndex + 1)
        : null;
      const dish = menuItems.find((item) => item.id === dishId);

      if (!dish) return [];

      const selectedSize = sizeLabel
        ? dish.sizes?.find((size) => size.label === sizeLabel)
        : null;

      return [{
        selectionKey,
        dish: {
          ...dish,
          name: selectedSize ? `${dish.name} (${selectedSize.label})` : dish.name,
          price: selectedSize?.price ?? dish.price,
        },
        qty,
      }];
    });

  const totalCount = chosenEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = chosenEntries.reduce(
    (sum, entry) => sum + entry.dish.price * entry.qty,
    0
  );

  const plateSlots = chosenEntries;

  return (
    <section
      id="build-thali"
      className="section builder"
      aria-labelledby="builder-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Interactive platter</p>
            <h2 id="builder-heading" className="section-title">
              Build your thali
            </h2>
            <p className="section-subtitle">
              Mix starters, mains, desserts, and drinks to preview your shared
              table.
            </p>
          </div>

          <span className="sample-badge">Sample menu</span>
        </div>

        <p className="sample-note">{menuNotice}</p>

        <div className="builder__grid">
          {/* Left: Category tabs + dish picker */}
          <div className="builder__picker">
            <div
              className="menu-tabs__bar"
              role="tablist"
              aria-label="Thali builder categories"
            >
              {menuCategories.map((cat) => {
                const isSelected = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`menu-tabs__tab${isSelected ? ' menu-tabs__tab--active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="builder__list" role="tabpanel">
              {categoryDishes.map((dish) => {
                const sizes = dish.sizes || [];
                const selectedSize = sizeSelections[dish.id] || sizes[0]?.label;
                const variant = sizes.find((size) => size.label === selectedSize);
                const selectionKey = variant ? `${dish.id}:${variant.label}` : dish.id;
                const qty = selectedQuantities[selectionKey] || 0;
                const displayPrice = variant?.price ?? dish.price;

                return (
                  <div key={dish.id} className="builder-item">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="builder-item__img"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = '/images/dish-chicken-mandhi.png';
                      }}
                    />

                    <div className="builder-item__info">
                      <div className="builder-item__top">
                        <h3 className="builder-item__name">{dish.name}</h3>
                        <span
                          className={`dish-card__dietary dish-card__dietary--${dish.dietary}`}
                        >
                          {dish.dietary === 'non-veg' ? 'Non-veg' : 'Veg'}
                        </span>
                      </div>
                      <p className="builder-item__desc">{dish.description}</p>
                      {sizes.length > 0 && (
                        <div className="builder-item__sizes" role="group" aria-label={`Choose size for ${dish.name}`}>
                          {sizes.map((size) => (
                            <button
                              key={size.label}
                              type="button"
                              className={`builder-item__size${selectedSize === size.label ? ' builder-item__size--active' : ''}`}
                              aria-pressed={selectedSize === size.label}
                              onClick={() => setSizeSelections((current) => ({
                                ...current,
                                [dish.id]: size.label,
                              }))}
                            >
                              {size.label}
                            </button>
                          ))}
                        </div>
                      )}
                      <p className="builder-item__price">
                        {restaurantInfo.currency}
                        {displayPrice}
                      </p>
                    </div>

                    <div className="builder-item__controls">
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="btn btn--outline-plum builder-item__add"
                          onClick={() => onAddDish(selectionKey)}
                          aria-label={`Add ${dish.name}${variant ? ` ${variant.label}` : ''} to thali`}
                        >
                          + Add
                        </button>
                      ) : (
                        <div
                          className="qty-stepper"
                          aria-label={`${dish.name} quantity`}
                        >
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            onClick={() => onRemoveDish(selectionKey)}
                            aria-label={`Remove one ${dish.name}`}
                          >
                            −
                          </button>
                          <span className="qty-stepper__val">{qty}</span>
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            onClick={() => onAddDish(selectionKey)}
                            aria-label={`Add one more ${dish.name}`}
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live visual plate + running total */}
          <aside className="builder__summary" aria-label="Your thali plate">
            <div className="plate-preview">
              <div className="plate-preview__rim">
                <div className="plate-preview__center">
                  {plateSlots.length === 0 ? (
                    <span className="plate-preview__empty-hint">
                      Tap + Add to place dishes here
                    </span>
                  ) : (
                    <span className="plate-preview__count">
                      {totalCount} {totalCount === 1 ? 'dish' : 'dishes'}
                    </span>
                  )}
                </div>

                <AnimatePresence>
                  {plateSlots.map(({ selectionKey, dish, qty }, idx) => {
                    const angleRad =
                      ((idx * (360 / Math.max(plateSlots.length, 1)) - 90) *
                        Math.PI) /
                      180;
                    const orbitRadius = plateSlots.length <= 4 ? 29 : plateSlots.length <= 6 ? 27 : plateSlots.length <= 8 ? 25 : 23;
                    const bowlSize = plateSlots.length <= 4 ? '21%' : plateSlots.length <= 6 ? '18%' : plateSlots.length <= 8 ? '16%' : '13%';
                    const xPct = 41 + Math.cos(angleRad) * orbitRadius;
                    const yPct = 41 + Math.sin(angleRad) * orbitRadius;

                    return (
                      <motion.button
                        key={selectionKey}
                        type="button"
                        className="plate-bowl"
                        style={{ left: `${xPct}%`, top: `${yPct}%`, width: bowlSize, height: bowlSize }}
                        initial={{ scale: 0.35, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.3, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        onClick={() => onRemoveDish(selectionKey)}
                        title={`Click to remove one ${dish.name}`}
                        aria-label={`${dish.name} × ${qty}. Click to remove one.`}
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          loading="lazy"
                          className="plate-bowl__img"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = '/images/dish-chicken-mandhi.png';
                          }}
                        />
                        {qty > 1 && <span className="plate-bowl__qty">×{qty}</span>}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            <div className="builder-receipt">
              <div className="builder-receipt__header">
                <h3 className="builder-receipt__title">Your plate</h3>
                {chosenEntries.length > 0 && (
                  <button
                    type="button"
                    className="builder-receipt__clear"
                    onClick={onClear}
                  >
                    Clear all
                  </button>
                )}
              </div>

              {chosenEntries.length === 0 ? (
                <p className="builder-receipt__empty">
                  No dishes added yet. Choose dishes on the left to build a
                  custom sample thali.
                </p>
              ) : (
                <ul className="builder-receipt__items">
                  {chosenEntries.map(({ dish, qty }) => (
                    <li key={dish.id} className="builder-receipt__row">
                      <span>
                        {dish.name} × {qty}
                      </span>
                      <span className="builder-receipt__amount">
                        {restaurantInfo.currency}
                        {dish.price * qty}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="builder-receipt__total" aria-live="polite">
                <span>Sample total</span>
                <span className="builder-receipt__total-val">
                  {restaurantInfo.currency}
                  {totalPrice}
                </span>
              </div>

              <a href="#table-booking" className="btn btn--gold builder-receipt__cta">
                Use in table booking
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
