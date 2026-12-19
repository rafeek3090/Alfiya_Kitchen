import PageMeta from '../components/PageMeta';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import {
  galleryPhotos,
  pagesMeta,
  storyContent,
} from '../data/restaurant';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title={pagesMeta.about.title}
        description={pagesMeta.about.description}
      />

      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">Our story</h1>
          <p className="page-header__subtitle">
            Good food, made fresh and meant to be shared with your people.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="about-story-heading">
        <div className="container about-story">
          <div className="about-story__copy">
            <h2 id="about-story-heading" className="section-title">
              {storyContent.title}
            </h2>
            <div className="about-story__paragraphs">
              {storyContent.fullParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-story__featured">
            <PhotoPlaceholder
              src={storyContent.storyPhoto.src}
              alt={storyContent.storyPhoto.alt}
              caption={storyContent.storyPhoto.caption}
            />
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="gallery-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 id="gallery-heading" className="section-title">
                Photo gallery
              </h2>
              <p className="section-subtitle">
                Labelled photo placeholders ready to be swapped with real photos
                of the kitchen, dishes, and dining space.
              </p>
            </div>
          </div>

          <div className="about-gallery">
            {galleryPhotos.map((photo) => (
              <PhotoPlaceholder
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                caption={photo.caption}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

