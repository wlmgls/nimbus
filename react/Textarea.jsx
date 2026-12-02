/** Textarea — multiline field with hint/error, mirrors Input. */
export default function Textarea({ label, required = false, hint, error, className = "", id, ...props }) {
  const tid = id || (label ? `ta-${label}` : undefined);
  return (
    <div className="field">
      {label && <label htmlFor={tid}>{label} {required && <span className="req">*</span>}</label>}
      <textarea id={tid}
        className={["textarea", error ? "is-error" : "", className].filter(Boolean).join(" ")}
        aria-invalid={!!error} {...props} />
      {error ? <span className="error-text">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
}
