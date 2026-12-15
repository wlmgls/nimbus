import { forwardRef, useId } from "react";

/**
 * Input — labelled text field with hint/error states. Ref lands on the native <input>, not the .field wrapper.
 * @param {string} label
 * @param {boolean} required  also set on the native <input>, so browser form validation applies
 * @param {string} hint
 * @param {string} error  shows error styling + message; aria-invalid is rendered only while set
 * @param {"md"|"sm"} size  not forwarded: native <input size> is a character count
 * @param {string} fieldClassName  extra class on the outer .field; className stays on the <input>
 * @param {React.ReactNode} leading  icon inside the field before the text (aria-hidden)
 */
const Input = forwardRef(function Input({
  label,
  required = false,
  hint,
  error,
  size = "md",
  className = "",
  fieldClassName = "",
  leading,
  id,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}, ref) {
  const autoId = useId();
  const inputId = id || autoId;
  const errId = `${inputId}-err`;
  const hintId = `${inputId}-hint`;
  const describedBy = [error ? errId : hint ? hintId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const input = (
    <input
      ref={ref}
      id={inputId}
      className={["input", size !== "md" ? `input-${size}` : "", error ? "is-error" : "", className].filter(Boolean).join(" ")}
      required={required}
      {...props}
      aria-invalid={error ? true : ariaInvalid}
      aria-describedby={describedBy}
    />
  );
  return (
    <div className={["field", fieldClassName].filter(Boolean).join(" ")}>
      {label && (
        <label htmlFor={inputId}>
          {label}{required && <> <span className="req">*</span></>}
        </label>
      )}
      {leading ? (
        <span className={["input-affix", size === "sm" && "input-affix-sm"].filter(Boolean).join(" ")}>
          <span className="input-leading" aria-hidden="true">{leading}</span>
          {input}
        </span>
      ) : input}
      {error ? (
        <span id={errId} className="error-text">{error}</span>
      ) : hint ? (
        <span id={hintId} className="hint">{hint}</span>
      ) : null}
    </div>
  );
});
Input.displayName = "Input";
export default Input;
