import { Link } from 'react-router-dom';
import Container from '../../../../shared/components/Container';
import Button from '../../../../shared/components/Button';
import './HeroSection.css';

/**
 * Home page hero with headline, CTA, and coffee image
 */
export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <Container className="hero__container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">Specialty Coffee · Portland, OR</p>
            <h1 id="hero-heading" className="hero__title">
              Where Every Cup
              <span className="hero__title-accent"> Blooms</span>
            </h1>
            <p className="hero__description">
              Experience the art of specialty coffee in a warm, inviting space.
              From single-origin pour-overs to handcrafted pastries, every detail
              is designed to delight your senses.
            </p>
            <div className="hero__actions">
              <Link to="/menu">
                <Button variant="primary" size="lg">
                  Explore Our Menu
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Visit Us
                </Button>
              </Link>
            </div>
          </div>
          <div className="hero__image-wrapper">
            <img
              src="https://media.restodata.ca/2025-september/25120243-1594-image.png"
              alt="Artisan latte with beautiful leaf latte art in a ceramic cup"
              className="hero__image"
              loading="eager"
            />
            <div className="hero__image-accent" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
