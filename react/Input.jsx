/**
 * Input — labelled text field with hint/error states.
 * @param {string} label
 * @param {boolean} required
 * @param {string} hint
 * @param {string} error  shows error styling + message
 * @param {"md"|"sm"} size  not forwarded: native <input size> is a character count
 */
export default function Input({
  label,
  required = false,
  hint,
  error,
  size = "md",
  className = "",
  id,
  ...props
}) {
  const inputId = id || (label ? `in-${label}` : undefined);
  return (
    <div className="field">
      {label && (
        <label htmlFor={inputId}>
          {label} {required && <span className="req">*</span>}
        </label>
      )}
      <input
        id={inputId}
        className={["input", size !== "md" ? `input-${size}` : "", error ? "is-error" : "", className].filter(Boolean).join(" ")}
        aria-invalid={!!error}
        {...props}
      />
      {error ? (
        <span className="error-text">{error}</span>
      ) : hint ? (
        <span className="hint">{hint}</span>
      ) : null}
    </div>
  );
}
