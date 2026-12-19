import { useState } from 'react';
import { restaurantInfo } from '../data/restaurant';
import './DishCard.css';

const accentClassMap = {
  red: 'dish-card__marker--red',
  gold: 'dish-card__marker--gold',
  green: 'dish-card__marker--green',
};

export default function DishCard({ dish }) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const markerClass = accentClassMap[dish.accent] || 'dish-card__marker--gold';
  const dietaryLabel = dish.dietary === 'non-veg' ? 'Non-veg' : 'Veg';
  const sizes = dish.sizes || [];
  const selectedSize = sizes[selectedSizeIndex];
  const displayPrice = selectedSize?.price ?? dish.price;

  const isMainHighlight = dish.category === 'Mains' && dish.popular;

  return (
    <article className={`dish-card${isMainHighlight ? ' dish-card--main-highlight' : ''}`}>
      <div className={`dish-card__marker ${markerClass}`} aria-hidden="true" />

      <div className="dish-card__body">
        <div className="dish-card__header">
          <h3 className="dish-card__title">{dish.name}</h3>
          {isMainHighlight && (
            <span className="dish-card__highlight">House favourite</span>
          )}
          <span
            className={`dish-card__dietary dish-card__dietary--${dish.dietary}`}
          >
            {dietaryLabel}
          </span>
        </div>
        <p className="dish-card__desc">{dish.description}</p>
        {sizes.length > 0 && (
          <div className="dish-card__sizes" role="group" aria-label={`Choose size for ${dish.name}`}>
            {sizes.map((size, index) => (
              <button
                key={size.label}
                type="button"
                className={`dish-card__size${selectedSizeIndex === index ? ' dish-card__size--active' : ''}`}
                aria-pressed={selectedSizeIndex === index}
                onClick={() => setSelectedSizeIndex(index)}
              >
                {size.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="dish-card__price" aria-label={`Price ${restaurantInfo.currency}${displayPrice}`}>
        {restaurantInfo.currency}
        {displayPrice}
      </div>
    </article>
  );
}

