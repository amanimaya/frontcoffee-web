import './Textarea.css';

/**
 * Accessible textarea with label and error support
 */
export default function Textarea({
  id,
  label,
  value,
  onChange,
  error,
  required = false,
  placeholder,
  rows = 5,
  className = '',
  ...props
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`textarea-group ${className}`}>
      <label htmlFor={id} className="textarea-group__label">
        {label}
        {required && <span className="textarea-group__required" aria-hidden="true"> *</span>}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={`textarea-group__textarea ${error ? 'textarea-group__textarea--error' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={errorId}
        {...props}
      />
      {error && (
        <span id={errorId} className="textarea-group__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
