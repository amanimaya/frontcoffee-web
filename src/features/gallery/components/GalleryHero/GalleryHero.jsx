import Container from '../../../../shared/components/Container';
import './GalleryHero.css';

/**
 * Gallery page hero section
 */
export default function GalleryHero() {
  return (
    <section className="gallery-hero" aria-labelledby="gallery-hero-heading">
      <Container>
        <div className="gallery-hero__content">
          <h1 id="gallery-hero-heading" className="gallery-hero__title">
            Our Gallery
          </h1>
          <p className="gallery-hero__subtitle">
            Step inside Brew & Bloom. A glimpse into the atmosphere, craftsmanship,
            and community that make our café special.
          </p>
        </div>
      </Container>
    </section>
  );
}
