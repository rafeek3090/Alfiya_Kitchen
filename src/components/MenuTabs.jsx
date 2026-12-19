import { useState, useRef } from 'react';
import DishCard from './DishCard';
import './MenuTabs.css';

export default function MenuTabs({ categories, items, notice }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const tabRefs = useRef([]);

  const visibleItems = items.filter((item) => item.category === activeCategory);

  const handleKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveCategory(categories[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="menu-tabs">
      <div
        className="menu-tabs__bar"
        role="tablist"
        aria-label="Menu categories"
      >
        {categories.map((category, index) => {
          const isSelected = category === activeCategory;
          return (
            <button
              key={category}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${category}`}
              aria-selected={isSelected}
              aria-controls={`panel-${category}`}
              tabIndex={isSelected ? 0 : -1}
              className={`menu-tabs__tab${isSelected ? ' menu-tabs__tab--active' : ''}`}
              onClick={() => setActiveCategory(category)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {notice && (
        <p className="sample-note">
          <span className="sample-badge">Sample</span>
          <span>{notice}</span>
        </p>
      )}

      <div
        role="tabpanel"
        id={`panel-${activeCategory}`}
        aria-labelledby={`tab-${activeCategory}`}
        className="menu-tabs__panel"
      >
        {visibleItems.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}

