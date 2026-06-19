import MenuCard from '../../../../shared/components/MenuCard';
import EmptyState from '../../../../shared/components/EmptyState';
import './MenuGrid.css';

/**
 * Responsive grid of menu item cards
 */
export default function MenuGrid({ items }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No items found"
        message="Try selecting a different category to see more options."
      />
    );
  }

  return (
    <div className="menu-grid" role="list">
      {items.map((item) => (
        <div key={item.id} role="listitem">
          <MenuCard
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        </div>
      ))}
    </div>
  );
}
