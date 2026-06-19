import { Link } from 'react-router-dom';
import Container from '../../../../shared/components/Container';
import SectionTitle from '../../../../shared/components/SectionTitle';
import MenuCard from '../../../../shared/components/MenuCard';
import Button from '../../../../shared/components/Button';
import LoadingSpinner from '../../../../shared/components/LoadingSpinner';
import EmptyState from '../../../../shared/components/EmptyState';
import ErrorBanner from '../../../../components/ErrorBanner';
import { useBestMenus } from '../../../../hooks/useBestMenus';
import './BestSellersSection.css';

/**
 * Featured menu items / best sellers from API
 */
export default function BestSellersSection() {
  const { data: items, loading, error, refetch } = useBestMenus();

  return (
    <section className="best-sellers section section--secondary" aria-labelledby="bestsellers-heading">
      <Container>
        <SectionTitle
          title="Our Best Sellers"
          subtitle="Customer favorites crafted with care, every single day."
        />

        <ErrorBanner message={error} onRetry={refetch} />

        {loading ? (
          <LoadingSpinner message="Loading best sellers..." />
        ) : items.length === 0 ? (
          <EmptyState
            icon="☕"
            title="No best sellers yet"
            message="Check back soon for our featured items."
          />
        ) : (
          <div className="best-sellers__grid">
            {items.map((item) => (
              <MenuCard
                key={item.id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            ))}
          </div>
        )}

        <div className="best-sellers__cta">
          <Link to="/menu">
            <Button variant="primary" size="lg">
              View Full Menu
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
