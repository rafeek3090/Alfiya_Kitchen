import { visitDetails } from '../data/restaurant';
import './VisitInfo.css';

export default function VisitInfo({ showMapLink = false }) {
  const hasMapUrl = Boolean(visitDetails.mapUrl && visitDetails.mapUrl.trim());

  return (
    <div className="visit-info">
      <div className="visit-info__grid">
        <div className="visit-info__card">
          <p className="visit-info__label">Opening hours</p>
          <p className="visit-info__value">{visitDetails.hours}</p>
        </div>

        <div className="visit-info__card">
          <p className="visit-info__label">Address</p>
          <p className="visit-info__value">{visitDetails.address}</p>
        </div>

        <div className="visit-info__card">
          <p className="visit-info__label">Phone</p>
          <p className="visit-info__value">{visitDetails.phone}</p>
        </div>

        {showMapLink && (
          <div className="visit-info__card">
            <p className="visit-info__label">Map link</p>
            {hasMapUrl ? (
              <div className="visit-info__action">
                <a
                  href={visitDetails.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--plum"
                >
                  Open in maps
                </a>
              </div>
            ) : (
              <p className="visit-info__value">{visitDetails.mapStatusLabel}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

