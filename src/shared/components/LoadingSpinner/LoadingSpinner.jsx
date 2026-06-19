/**
 * Loading spinner with optional message
 */
export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="loading-spinner__icon" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
