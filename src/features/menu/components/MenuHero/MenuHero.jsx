import Container from '../../../../shared/components/Container';
import './MenuHero.css';

/**
 * Menu page hero banner
 */
export default function MenuHero() {
  return (
    <section className="menu-hero" aria-labelledby="menu-hero-heading">
      <Container>
        <div className="menu-hero__content">
          <h1 id="menu-hero-heading" className="menu-hero__title">
            Discover Our Menu
          </h1>
          <p className="menu-hero__subtitle">
            From artisan espresso to fresh-baked pastries, every item is made
            with premium ingredients and genuine care.
          </p>
        </div>
      </Container>
    </section>
  );
}
