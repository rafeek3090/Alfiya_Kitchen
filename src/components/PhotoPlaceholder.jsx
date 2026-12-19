import './PhotoPlaceholder.css';

export default function PhotoPlaceholder({ src, alt, caption }) {
  return (
    <figure className="photo-placeholder">
      <div className="photo-placeholder__frame">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="photo-placeholder__img"
        />
      </div>
      {caption && (
        <figcaption className="photo-placeholder__caption">{caption}</figcaption>
      )}
    </figure>
  );
}

