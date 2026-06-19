import { MENU_CATEGORIES } from '../../../../shared/utils/constants';
import './CategoryFilter.css';

/**
 * Reusable category filter buttons
 */
export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
  categories = MENU_CATEGORIES,
  ariaLabel = 'Categories',
  formatLabel,
}) {
  const labelFor = (category) =>
    formatLabel ? formatLabel(category) : category;

  return (
    <nav className="category-filter" aria-label={ariaLabel}>
      <ul className="category-filter__list" role="list">
        {categories.map((category) => (
          <li key={category}>
            <button
              className={`category-filter__btn ${
                activeCategory === category ? 'category-filter__btn--active' : ''
              }`}
              onClick={() => onCategoryChange(category)}
              aria-pressed={activeCategory === category}
            >
              {labelFor(category)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
