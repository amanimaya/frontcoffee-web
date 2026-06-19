import './GalleryCard.css';
import { formatGalleryCategory } from '../../utils/helpers';

/**
 * Gallery image card with title, category, and hover zoom
 */
export default function GalleryCard({ title, category, image }) {
  return (
    <figure className="gallery-card">
      <div className="gallery-card__image-wrapper">
        <img
          src={image}
          alt={title || 'Gallery photo'}
          className="gallery-card__image"
          loading="lazy"
        />
        <div className="gallery-card__overlay">
          {title && <span className="gallery-card__title">{title}</span>}
          {category && (
            <span className="gallery-card__category">{formatGalleryCategory(category)}</span>
          )}
        </div>
      </div>
    </figure>
  );
}
