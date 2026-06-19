import MenuHero from '../../features/menu/components/MenuHero';
import CategoryFilter from '../../features/menu/components/CategoryFilter';
import MenuGrid from '../../features/menu/components/MenuGrid';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import ErrorBanner from '../../components/ErrorBanner';
import Container from '../../shared/components/Container';
import { useMenu } from '../../hooks/useMenu';
import { useState } from 'react';
import { formatMenuCategory } from '../../shared/utils/helpers';
import './MenuPage.css';

/**
 * Menu page with API-backed category filtering
 */
export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { data: items, loading, error, refetch } = useMenu(activeCategory);

  return (
    <div className="page-enter">
      <MenuHero />
      <section className="menu-page section" aria-label="Menu items">
        <Container>
          <CategoryFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            ariaLabel="Menu categories"
            formatLabel={formatMenuCategory}
          />
          <ErrorBanner message={error} onRetry={refetch} />
          {loading ? (
            <LoadingSpinner message="Brewing our menu..." />
          ) : (
            <MenuGrid items={items} />
          )}
        </Container>
      </section>
    </div>
  );
}
