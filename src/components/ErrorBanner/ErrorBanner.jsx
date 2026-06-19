import './ErrorBanner.css';

/**
 * Display API or form error messages
 */
export default function ErrorBanner({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <p className="error-banner__message">{message}</p>
      {onRetry && (
        <button type="button" className="error-banner__retry" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
