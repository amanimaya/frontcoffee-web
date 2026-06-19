import Container from '../../../../shared/components/Container';
import SectionTitle from '../../../../shared/components/SectionTitle';
import LoadingSpinner from '../../../../shared/components/LoadingSpinner';
import ErrorBanner from '../../../../components/ErrorBanner';
import { useCafeInfo } from '../../../../hooks/useCafeInfo';
import './AboutSection.css';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80';

/**
 * About us section powered by café info API
 */
export default function AboutSection() {
  const { data: cafeInfo, loading, error, refetch } = useCafeInfo();

  const story = cafeInfo?.story ||
    'Brew & Bloom began in 2018 when two coffee enthusiasts set out to create a space where quality meets comfort. What started as a small corner café has grown into a beloved neighborhood gathering place.';
  const mission = cafeInfo?.mission ||
    'Our mission is to craft moments of warmth and connection, one cup at a time.';
  const founders = cafeInfo?.founders || 'Elena & Marcus, Founders';
  const aboutImage = cafeInfo?.aboutImage || FALLBACK_IMAGE;

  return (
    <section className="about section" aria-labelledby="about-heading">
      <Container>
        <ErrorBanner message={error} onRetry={refetch} />

        {loading ? (
          <LoadingSpinner message="Loading our story..." />
        ) : (
          <div className="about__grid">
            <div className="about__image-wrapper">
              <img
                src={aboutImage}
                alt="Our coffee shop"
                className="about__image"
                loading="lazy"
              />
            </div>
            <div className="about__content">
              <SectionTitle
                title="Our Story"
                subtitle="Born from a passion for exceptional coffee and community."
                align="left"
                as="h2"
                headingId="about-heading"
              />
              <div className="about__text">
                {story.split('\n').filter(Boolean).map((paragraph) => (
                  <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                ))}
              </div>
              <blockquote className="about__mission">
                <p>&ldquo;{mission}&rdquo;</p>
                <cite>— {founders}</cite>
              </blockquote>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
