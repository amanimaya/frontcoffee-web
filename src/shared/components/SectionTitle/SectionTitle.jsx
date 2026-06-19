import './SectionTitle.css';

/**
 * Reusable section heading with optional subtitle
 */
export default function SectionTitle({
  title,
  subtitle,
  align = 'center',
  className = '',
  as: HeadingTag = 'h2',
  headingId,
}) {
  return (
    <header className={`section-title section-title--${align} ${className}`}>
      <HeadingTag id={headingId} className="section-title__heading">{title}</HeadingTag>
      {subtitle && (
        <p className="section-title__subtitle">{subtitle}</p>
      )}
    </header>
  );
}
