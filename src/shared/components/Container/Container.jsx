import './Container.css';

/**
 * Responsive container wrapper
 */
export default function Container({ children, className = '', as: Component = 'div', ...props }) {
  return (
    <Component className={`container ${className}`} {...props}>
      {children}
    </Component>
  );
}
