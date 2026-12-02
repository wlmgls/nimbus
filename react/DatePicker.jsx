import { useState, useRef, useEffect } from "react";

const DOW = ["日", "一", "二", "三", "四", "五", "六"];
const iso = (d) => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` : "";
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString();

/**
 * DatePicker — input + calendar popover.
 * @param {Date|string} value / defaultValue
 * @param {(isoDate:string, date:Date)=>void} onChange
 * @param {string} placeholder
 */
export default function DatePicker({ value, defaultValue, onChange, placeholder = "选择日期" }) {
  const toDate = (v) => (v instanceof Date ? v : v ? new Date(v) : null);
  const [selected, setSelected] = useState(toDate(defaultValue));
  const sel = value !== undefined ? toDate(value) : selected;
  const [view, setView] = useState(sel || new Date());
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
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

  return (
    <div className={`datepicker${open ? " open" : ""}`} ref={ref}>
      <input className="input" readOnly value={iso(sel)} placeholder={placeholder}
        style={{ cursor: "pointer", width: 180 }}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }} />
      <div className="calendar" role="dialog" aria-label="日期选择">
        <div className="cal-head">
          <button className="cal-nav" aria-label="上个月" onClick={() => setView(new Date(y, m - 1, 1))}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span className="cal-title">{y} 年 {m + 1} 月</span>
          <button className="cal-nav" aria-label="下个月" onClick={() => setView(new Date(y, m + 1, 1))}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div className="cal-grid">
          {DOW.map((d) => <div key={d} className="cal-dow">{d}</div>)}
          {cells.map(({ date, other }, i) => (
            <button key={i}
              className={`cal-day${other ? " other" : ""}${sameDay(date, today) ? " today" : ""}${sameDay(date, sel) ? " selected" : ""}`}
              onClick={() => pick(date)}>
              {date.getDate()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
