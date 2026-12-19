import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  menuItems,
  restaurantInfo,
  specialEvents,
} from '../data/restaurant';
import './ShowcaseCarousels.css';

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseCarousels({ selectedQuantities, onAddDish }) {
  const sectionRef = useRef(null);
  const drinksTrackRef = useRef(null);
  const specialsTrackRef = useRef(null);

  const drinks = menuItems.filter((item) => item.category === 'Drinks');

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.carousel-block', {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const scrollRow = (ref, dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="section section--soft carousels-section"
      aria-labelledby="drinks-specials-heading"
    >
      <div className="container">
        <h2 id="drinks-specials-heading" className="visually-hidden">
          Drinks and kitchen specials
        </h2>

        {/* Drinks Carousel */}
        <div className="carousel-block">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Pours &amp; coolers</p>
              <h3 className="section-title">Sample drinks</h3>
            </div>
            <div className="cravings__arrows">
              <button
                type="button"
                className="cravings__arrow-btn"
                onClick={() => scrollRow(drinksTrackRef, -1)}
                aria-label="Scroll drinks left"
              >
                ←
              </button>
              <button
                type="button"
                className="cravings__arrow-btn"
                onClick={() => scrollRow(drinksTrackRef, 1)}
                aria-label="Scroll drinks right"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={drinksTrackRef}
            className="carousel-track"
            tabIndex={0}
            aria-label="Sample drinks carousel"
          >
            {drinks.map((drink) => {
              const qty = selectedQuantities?.[drink.id] || 0;
              return (
                <article key={drink.id} className="carousel-card">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    loading="lazy"
                    className="carousel-card__img"
                  />
                  <div className="carousel-card__body">
                    <div className="carousel-card__top">
                      <span className="sample-badge">Sample</span>
                      <span className="carousel-card__price">
                        {restaurantInfo.currency}
                        {drink.price}
                      </span>
                    </div>
                    <h4 className="carousel-card__title">{drink.name}</h4>
                    <p className="carousel-card__desc">{drink.description}</p>
                    <button
                      type="button"
                      className="btn btn--outline-plum carousel-card__btn"
                      onClick={() => onAddDish(drink.id)}
                    >
                      {qty > 0 ? `Added (${qty}) +` : '+ Add to thali'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Specials & Events Carousel */}
        <div className="carousel-block carousel-block--specials">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Events &amp; specials</p>
              <h3 className="section-title">Kitchen gatherings</h3>
            </div>
            <div className="cravings__arrows">
              <button
                type="button"
                className="cravings__arrow-btn"
                onClick={() => scrollRow(specialsTrackRef, -1)}
                aria-label="Scroll specials left"
              >
                ←
              </button>
              <button
                type="button"
                className="cravings__arrow-btn"
                onClick={() => scrollRow(specialsTrackRef, 1)}
                aria-label="Scroll specials right"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={specialsTrackRef}
            className="carousel-track"
            tabIndex={0}
            aria-label="Kitchen specials carousel"
          >
            {specialEvents.map((event) => (
              <article key={event.id} className="carousel-card carousel-card--plum">
                <img
                  src={event.image}
                  alt={event.alt}
                  loading="lazy"
                  className="carousel-card__img"
                />
                <div className="carousel-card__body">
                  <div className="carousel-card__top">
                    <span className="hero-badge hero-badge--sample">
                      {event.tag}
                    </span>
                    <span className="carousel-card__schedule">
                      {event.schedule}
                    </span>
                  </div>
                  <h4 className="carousel-card__title carousel-card__title--light">
                    {event.title}
                  </h4>
                  <p className="carousel-card__desc carousel-card__desc--light">
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
