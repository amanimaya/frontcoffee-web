import Container from '../../../../shared/components/Container';
import SectionTitle from '../../../../shared/components/SectionTitle';
import Accordion from '../../../../shared/components/Accordion';
import { FAQ_ITEMS } from '../../../../shared/utils/constants';
import './FAQSection.css';

/**
 * FAQ section with accordion component
 */
export default function FAQSection() {
  return (
    <section className="faq section section--surface" aria-labelledby="faq-heading">
      <Container>
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before your visit."
        />
        <div className="faq__content">
          <Accordion items={FAQ_ITEMS} />
        </div>
      </Container>
    </section>
  );
}
