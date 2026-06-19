import './Button.css';

const VARIANTS = {
  primary: 'btn--primary',
  secondary: 'btn--secondary',
  outline: 'btn--outline',
  ghost: 'btn--ghost',
};

const SIZES = {
  sm: 'btn--sm',
  md: 'btn--md',
  lg: 'btn--lg',
};

/**
 * Reusable button component with multiple variants and sizes
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  as: Component = 'button',
  to,
  href,
  ariaLabel,
  ...props
}) {
  const classes = [
    'btn',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].filter(Boolean).join(' ');

  const commonProps = {
    className: classes,
    'aria-label': ariaLabel,
    ...props,
  };

  if (Component === 'a' || href) {
    return (
      <a href={href} {...commonProps}>
        {children}
      </a>
    );
  }

  return (
    <Component
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </Component>
  );
}
