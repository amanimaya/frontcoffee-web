import { useState, useMemo } from 'react';
import GalleryHero from '../../features/gallery/components/GalleryHero';
import GalleryGrid from '../../features/gallery/components/GalleryGrid';
import CategoryFilter from '../../features/menu/components/CategoryFilter';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import EmptyState from '../../shared/components/EmptyState';
import ErrorBanner from '../../components/ErrorBanner';
import Container from '../../shared/components/Container';
import { useGallery } from '../../hooks/useGallery';
import { GALLERY_CATEGORIES } from '../../shared/utils/constants';
import { formatGalleryCategory } from '../../shared/utils/helpers';
import './GalleryPage.css';

/**
 * Gallery page with API-backed images and category filtering
 */
export default function GalleryPage() {
  const { data: images, loading, error, refetch } = useGallery();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const fromData = [...new Set(images.map((img) => img.category).filter(Boolean))];
    const merged = ['All', ...GALLERY_CATEGORIES.filter((c) => c !== 'All')];
    fromData.forEach((cat) => {
      if (!merged.includes(cat)) merged.push(cat);
    });
    return merged;
  }, [images]);

  const filteredImages =
    activeCategory === 'All'
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <div className="page-enter">
      <GalleryHero />
      <section className="gallery-page section" aria-label="Photo gallery">
        <Container>
          <ErrorBanner message={error} onRetry={refetch} />
          {loading ? (
            <LoadingSpinner message="Loading gallery..." />
          ) : images.length === 0 ? (
            <EmptyState
              icon="📷"
              title="Gallery is empty"
              message="New photos will appear here soon."
            />
          ) : (
            <>
              <CategoryFilter
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                categories={categories}
                ariaLabel="Gallery categories"
                formatLabel={formatGalleryCategory}
              />
              {filteredImages.length === 0 ? (
                <EmptyState
                  icon="🔍"
                  title="No photos in this category"
                  message="Try selecting a different category."
                />
              ) : (
                <GalleryGrid images={filteredImages} />
              )}
            </>
          )}
        </Container>
      </section>
    </div>
  );
}
