import { useState } from 'react';
import { expandingGallery } from '../data/restaurant';
import './ExpandingGallery.css';

export default function ExpandingGallery() {
  const [activeId, setActiveId] = useState(expandingGallery[0].id);

  return (
    <section
      className="section gallery-section"
      aria-labelledby="expanding-gallery-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Atmosphere</p>
            <h2 id="expanding-gallery-heading" className="section-title">
              Inside Alfiya Kitchen
            </h2>
            <p className="section-subtitle">
              Hover or tap any panel to expand. Each image uses a labelled
              placeholder ready for your real photography.
            </p>
          </div>
        </div>

        <div className="expand-gallery">
          {expandingGallery.map((panel) => {
            const isExpanded = panel.id === activeId;
            return (
              <button
                key={panel.id}
                type="button"
                className={`expand-panel${isExpanded ? ' expand-panel--active' : ''}`}
                aria-expanded={isExpanded}
                onMouseEnter={() => setActiveId(panel.id)}
                onFocus={() => setActiveId(panel.id)}
                onClick={() => setActiveId(panel.id)}
              >
                <img
                  src={panel.src}
                  alt={panel.alt}
                  loading="lazy"
                  className="expand-panel__img"
                />
                <div className="expand-panel__scrim" aria-hidden="true" />
                <div className="expand-panel__content">
                  <span className="expand-panel__tag">{panel.tag}</span>
                  <h3 className="expand-panel__title">{panel.title}</h3>
                  <p className="expand-panel__caption">{panel.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
