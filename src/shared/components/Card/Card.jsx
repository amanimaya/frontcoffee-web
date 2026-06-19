import './Card.css';

/**
 * Generic card component with hover elevation
 */
export default function Card({
  children,
  className = '',
  hoverable = true,
  as: Component = 'article',
  ...props
}) {
  return (
    <Component
      className={`card ${hoverable ? 'card--hoverable' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
