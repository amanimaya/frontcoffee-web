/**
 * Empty state placeholder
 */
export default function EmptyState({ icon = '☕', title = 'Nothing here yet', message }) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-state__icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
    </div>
  );
}
