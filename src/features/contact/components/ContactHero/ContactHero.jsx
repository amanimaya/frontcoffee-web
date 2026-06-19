import Container from '../../../../shared/components/Container';
import './ContactHero.css';

/**
 * Contact page hero section
 */
export default function ContactHero() {
  return (
    <section className="contact-hero" aria-labelledby="contact-hero-heading">
      <Container>
        <div className="contact-hero__content">
          <h1 id="contact-hero-heading" className="contact-hero__title">
            Get in Touch
          </h1>
          <p className="contact-hero__subtitle">
            We&apos;d love to hear from you. Whether it&apos;s a question about our menu,
            a reservation request, or just to say hello — reach out anytime.
          </p>
        </div>
      </Container>
    </section>
  );
}
