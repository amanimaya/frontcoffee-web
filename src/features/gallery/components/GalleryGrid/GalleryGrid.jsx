import GalleryCard from '../../../../shared/components/GalleryCard';
import './GalleryGrid.css';

/**
 * Responsive gallery grid with title and category
 */
export default function GalleryGrid({ images }) {
  return (
    <div className="gallery-grid" role="list" aria-label="Café photo gallery">
      {images.map((item, index) => (
        <div
          key={item.id}
          className={`gallery-grid__item ${index % 3 === 0 ? 'gallery-grid__item--tall' : ''}`}
          role="listitem"
        >
          <GalleryCard
            title={item.title}
            category={item.category}
            image={item.image}
          />
        </div>
      ))}
    </div>
  );
}
