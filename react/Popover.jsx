import { useState, useRef, useEffect } from "react";

/**
 * Popover — click a trigger to reveal floating content.
 * @param {React.ReactNode} trigger
 * @param {"start"|"end"} align
 */
export default function Popover({ trigger, align = "start", children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onEsc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onEsc); };
  }, []);
  return (
    <div className="popover-wrap" ref={ref}>
      <span onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}>{trigger}</span>
      <div className={`popover ${align}${open ? " open" : ""}`} role="dialog">{children}</div>
    </div>
  );
}
