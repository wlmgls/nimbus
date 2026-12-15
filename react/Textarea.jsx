import { forwardRef, useId } from "react";

/**
 * Textarea — multiline field with hint/error, mirrors Input. Ref lands on the native <textarea>.
 * @param {boolean} required  also set on the native <textarea>
 * @param {string} fieldClassName  extra class on the outer .field; className stays on the <textarea>
 */
const Textarea = forwardRef(function Textarea({ label, required = false, hint, error, className = "", fieldClassName = "", id, ...props }, ref) {
  const autoId = useId();
  const tid = id || autoId;
  const errId = `${tid}-err`;
  const hintId = `${tid}-hint`;
  return (
    <div className={["field", fieldClassName].filter(Boolean).join(" ")}>
      {label && <label htmlFor={tid}>{label}{required && <> <span className="req">*</span></>}</label>}
      <textarea ref={ref} id={tid}
        className={["textarea", error ? "is-error" : "", className].filter(Boolean).join(" ")}
        required={required} aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined} {...props} />
      {error ? <span id={errId} className="error-text">{error}</span> : hint ? <span id={hintId} className="hint">{hint}</span> : null}
    </div>
  );
});
Textarea.displayName = "Textarea";
export default Textarea;
