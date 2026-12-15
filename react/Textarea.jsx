import { forwardRef, useId } from "react";

/**
 * Textarea — multiline field with hint/error, mirrors Input. Ref lands on the native <textarea>.
 * @param {boolean} required  also set on the native <textarea>
 * @param {string} fieldClassName  extra class on the outer .field; className stays on the <textarea>
 */
const Textarea = forwardRef(function Textarea({ label, required = false, hint, error, className = "", fieldClassName = "", id, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, ...props }, ref) {
  const autoId = useId();
  const tid = id || autoId;
  const errId = `${tid}-err`;
  const hintId = `${tid}-hint`;
  const describedBy = [error ? errId : hint ? hintId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  return (
    <div className={["field", fieldClassName].filter(Boolean).join(" ")}>
      {label && <label htmlFor={tid}>{label}{required && <> <span className="req">*</span></>}</label>}
      <textarea ref={ref} id={tid}
        className={["textarea", error ? "is-error" : "", className].filter(Boolean).join(" ")}
        required={required}
        {...props}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy} />
      {error ? <span id={errId} className="error-text">{error}</span> : hint ? <span id={hintId} className="hint">{hint}</span> : null}
    </div>
  );
});
Textarea.displayName = "Textarea";
export default Textarea;
