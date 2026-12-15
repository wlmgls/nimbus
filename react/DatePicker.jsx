import { forwardRef, useState, useRef, useEffect, useId, useMemo } from "react";

const iso = (d) => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` : "";
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString();
const toDate = (v) => {
  if (!v) return null;
  if (v instanceof Date) return v;
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const [y, m, d] = v.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(v);
};

/**
 * DatePicker — input + calendar popover.
 * @param {Date|string} value / defaultValue
 * @param {(isoDate:string, date:Date)=>void} onChange
 * @param {string} placeholder
 * @param {Date|string} min
 * @param {Date|string} max
 * @param {React.ReactNode} label
 * @param {boolean} disabled
 * @param {React.ReactNode} error
 * @param {string} locale  BCP 47 locale tag, defaults to navigator.language
 */
const DatePicker = forwardRef(function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = "",
  min,
  max,
  label,
  disabled = false,
  error,
  locale,
  id,
  className = "",
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  onClick,
  ...props
}, ref) {
  const [selected, setSelected] = useState(toDate(defaultValue));
  const sel = value !== undefined ? toDate(value) : selected;
  const [view, setView] = useState(sel || new Date());
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const autoId = useId();
  const inputId = id || autoId;
  const errId = `${inputId}-err`;
  const describedBy = [error ? errId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  const loc = locale || (typeof navigator !== "undefined" ? navigator.language : undefined);
  const dowLabels = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(loc, { weekday: "narrow" });
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 7 + i)));
  }, [loc]);
  const monthLabel = useMemo(
    () => new Intl.DateTimeFormat(loc, { year: "numeric", month: "long" }).format(view),
    [loc, view]
  );

  const minIso = iso(toDate(min));
  const maxIso = iso(toDate(max));

  useEffect(() => {
    const onDoc = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onEsc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onEsc); };
  }, []);

  const y = view.getFullYear(), m = view.getMonth();
  const first = new Date(y, m, 1);
  const startPad = first.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = new Date();

  const cells = [];
  for (let i = 0; i < startPad; i++) {
    const d = new Date(y, m, i - startPad + 1);
    cells.push({ date: d, other: true });
  }
  for (let d = 1; d <= daysInMonth; d++) cells.push({ date: new Date(y, m, d), other: false });
  while (cells.length % 7 !== 0) {
    const last = cells[cells.length - 1].date;
    cells.push({ date: new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1), other: true });
  }

  const pick = (d) => { setSelected(d); onChange?.(iso(d), d); setOpen(false); };

  const picker = (
    <div className={["datepicker", open && !disabled ? "open" : "", className].filter(Boolean).join(" ")} ref={wrapRef}>
      <input
        ref={ref}
        id={inputId}
        className={["input", error ? "is-error" : ""].filter(Boolean).join(" ")}
        readOnly
        disabled={disabled}
        value={iso(sel)}
        placeholder={placeholder}
        {...props}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
        onClick={(e) => { if (disabled) return; e.stopPropagation(); setOpen((o) => !o); onClick?.(e); }}
      />
      <div className="calendar" role="dialog" aria-label={monthLabel}>
        <div className="cal-head">
          <button type="button" className="cal-nav" aria-label="<" onClick={() => setView(new Date(y, m - 1, 1))}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span className="cal-title">{monthLabel}</span>
          <button type="button" className="cal-nav" aria-label=">" onClick={() => setView(new Date(y, m + 1, 1))}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div className="cal-grid">
          {dowLabels.map((d, i) => <div key={i} className="cal-dow">{d}</div>)}
          {cells.map(({ date, other }, i) => {
            const key = iso(date);
            const outOfRange = Boolean((minIso && key < minIso) || (maxIso && key > maxIso));
            return (
              <button type="button" key={i} disabled={outOfRange}
                className={`cal-day${other ? " other" : ""}${sameDay(date, today) ? " today" : ""}${sameDay(date, sel) ? " selected" : ""}`}
                onClick={() => pick(date)}>
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (!label && !error) return picker;
  return (
    <div className="field">
      {label && <label htmlFor={inputId}>{label}</label>}
      {picker}
      {error && <span id={errId} className="error-text">{error}</span>}
    </div>
  );
});
DatePicker.displayName = "DatePicker";
export default DatePicker;
