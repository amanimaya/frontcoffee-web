import ContactHero from '../../features/contact/components/ContactHero';
import ContactInfo from '../../features/contact/components/ContactInfo';
import ContactForm from '../../features/contact/components/ContactForm';
import MapSection from '../../features/contact/components/MapSection';
import FAQSection from '../../features/contact/components/FAQSection';
import Container from '../../shared/components/Container';
import './ContactPage.css';

/**
 * Contact page with info, form, map, and FAQ
 */
export default function ContactPage() {
  return (
    <div className="page-enter">
      <ContactHero />

      <section className="contact-page section" aria-label="Contact information and form">
        <Container>
          <div className="contact-page__grid">
            <ContactInfo />
            <ContactForm />
          </div>
        </Container>
      </section>

      <section className="contact-page__map section" aria-label="Map">
        <Container>
          <MapSection />
        </Container>
      </section>

      <FAQSection />
    </div>
  );
}
