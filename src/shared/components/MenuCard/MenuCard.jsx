import Card from '../Card';
import { formatPrice } from '../../utils/helpers';
import './MenuCard.css';

/**
 * Menu item card with image, name, description, and price
 */
export default function MenuCard({ name, description, price, image, imageAlt }) {
  return (
    <Card className="menu-card">
      <div className="menu-card__image-wrapper">
        <img
          src={image}
          alt={imageAlt || name}
          className="menu-card__image"
          loading="lazy"
        />
      </div>
      <div className="menu-card__body">
        <div className="menu-card__header">
          <h3 className="menu-card__name">{name}</h3>
          <span className="menu-card__price" aria-label={`Price: ${formatPrice(price)}`}>
            {formatPrice(price)}
          </span>
        </div>
        <p className="menu-card__description">{description}</p>
      </div>
    </Card>
  );
}
