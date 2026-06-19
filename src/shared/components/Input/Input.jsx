import './Input.css';

/**
 * Accessible form input with label and error support
 */
export default function Input({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  placeholder,
  className = '',
  ...props
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`input-group ${className}`}>
      <label htmlFor={id} className="input-group__label">
        {label}
        {required && <span className="input-group__required" aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`input-group__input ${error ? 'input-group__input--error' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={errorId}
        {...props}
      />
      {error && (
        <span id={errorId} className="input-group__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
