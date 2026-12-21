import { useState, useRef, useEffect, useLayoutEffect, useId } from "react";

const MARGIN = 8;
const clampLevel = (level) => Math.max(1, Math.min(4, Number(level) || 1));

/**
 * Outline — document table of contents: a narrow tick rail (one tick per heading) that opens a
 * heading list on hover or keyboard focus. The consumer owns scrolling and scroll-spy; this only
 * shows `items`, marks `activeId` and reports clicks through `onSelect`.
 * @param {{id:string,text:string,level:1|2|3|4|5|6}[]} items  headings in document order
 * @param {string|null} activeId  the heading of the current section
 * @param {(id:string)=>void} onSelect  called when a heading is chosen (click or Enter)
 * @param {string} label  accessible name of the rail and the list, e.g. "目录"
 * @param {"comfortable"|"compact"} density  compact: tighter rows and tick pitch (.outline-compact)
 * @param {boolean} sticky  adds .outline-sticky (position: sticky; top: var(--outline-top, --sp-4))
 * @param {boolean} closeOnSelect  close the card after a heading is chosen (default true)
 * @param {number} openDelay  ms before the card opens on hover
 * @param {number} closeDelay  ms before the card closes after the pointer leaves
 */
export default function Outline({ items = [], activeId = null, onSelect, label = "目录", density = "comfortable", sticky = false, closeOnSelect = true, openDelay = 60, closeDelay = 160, className = "", style, ...props }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const cardRef = useRef(null);
  const timer = useRef(0);
  const quietFocus = useRef(false);
  const listId = `${useId()}-outline`;
  const activeIndex = items.findIndex((it) => it.id === activeId);
  const tabIndexAt = activeIndex >= 0 ? activeIndex : 0;

  const later = (next, delay) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(next), delay); };
  const now = (next) => { clearTimeout(timer.current); setOpen(next); };
  useEffect(() => () => clearTimeout(timer.current), []);

  const links = () => Array.from(cardRef.current?.querySelectorAll(".outline-link") ?? []);
  // Focus moves inside the Outline never scroll anything (preventScroll): a plain focus() would
  // cancel a smooth scroll the consumer just started in onSelect. The card keeps the focused row
  // in view by adjusting its own scrollTop.
  const focusLink = (i) => {
    const all = links(), card = cardRef.current;
    if (!all.length) return;
    const el = all[(i + all.length) % all.length];
    el.focus({ preventScroll: true });
    if (card) {
      const r = el.getBoundingClientRect(), c = card.getBoundingClientRect();
      if (r.top < c.top) card.scrollTop -= c.top - r.top + MARGIN;
      else if (r.bottom > c.bottom) card.scrollTop += r.bottom - c.bottom + MARGIN;
    }
  };
  const backToRail = () => { quietFocus.current = true; railRef.current?.focus({ preventScroll: true }); };

  // Place the card over the rail with position: fixed, inside the viewport.
  const place = () => {
    const rail = railRef.current, card = cardRef.current;
    if (!rail || !card) return;
    const r = rail.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    const maxWidth = Math.max(0, vw - 2 * MARGIN);
    const width = Math.min(card.offsetWidth, maxWidth);
    const height = Math.min(card.offsetHeight, vh - 2 * MARGIN);
    const left = Math.max(MARGIN, Math.min(r.left, vw - width - MARGIN));
    const top = Math.max(MARGIN, Math.min(r.top, vh - height - MARGIN));
    setPos({ position: "fixed", left, top, "--outline-card-room": `${vw - left - MARGIN}px` });
  };

  useLayoutEffect(() => {
    if (!open) return;
    place();
    const card = cardRef.current, act = card?.querySelector(".outline-item.is-active");
    if (card && act) {
      const r = act.getBoundingClientRect(), c = card.getBoundingClientRect();
      card.scrollTop += r.top - c.top - (card.clientHeight - r.height) / 2;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onMove = () => place();
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => { window.removeEventListener("scroll", onMove, true); window.removeEventListener("resize", onMove); };
  }, [open]);

  // Hidden links must not take focus while the card fades out.
  useEffect(() => { if (cardRef.current) cardRef.current.inert = !open; }, [open]);

  // Keep the current tick in view when the rail itself scrolls.
  useEffect(() => {
    const rail = railRef.current, tick = rail?.querySelector(".outline-tick.is-active");
    if (!rail || !tick || rail.scrollHeight <= rail.clientHeight) return;
    const top = tick.offsetTop - rail.offsetTop;
    if (top < rail.scrollTop || top > rail.scrollTop + rail.clientHeight - 8) rail.scrollTop = top - rail.clientHeight / 2;
  }, [activeId, items.length]);

  const onRailKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
      e.preventDefault(); now(true);
      const i = e.key === "ArrowUp" && activeIndex < 0 ? items.length - 1 : tabIndexAt;
      requestAnimationFrame(() => focusLink(i));
    } else if (e.key === "Escape") now(false);
  };

  const onListKey = (e) => {
    const all = links(), i = all.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); focusLink(i + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focusLink(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); focusLink(0); }
    else if (e.key === "End") { e.preventDefault(); focusLink(all.length - 1); }
    else if (e.key === "Escape") { e.preventDefault(); now(false); backToRail(); }
  };

  const choose = (id) => {
    onSelect?.(id);
    if (!closeOnSelect) return;
    now(false);
    backToRail(); // the list is hidden now; keep focus on the rail without reopening it
  };

  return (
    <div ref={rootRef} {...props} style={style}
      className={["outline", density === "compact" && "outline-compact", sticky && "outline-sticky", open && "is-open", className].filter(Boolean).join(" ")}
      onPointerEnter={(e) => { if (e.pointerType !== "touch") later(true, openDelay); }}
      onPointerLeave={(e) => { if (e.pointerType !== "touch" && !cardRef.current?.contains(document.activeElement)) later(false, closeDelay); }}
      onBlur={(e) => { if (!rootRef.current?.contains(e.relatedTarget)) now(false); }}>
      <div ref={railRef} className="outline-rail" role="button" tabIndex={0} aria-label={label}
        aria-expanded={open} aria-controls={listId} style={{ "--outline-n": Math.max(items.length, 1) }}
        onFocus={() => { if (quietFocus.current) quietFocus.current = false; else now(true); }}
        onClick={() => now(true)} onKeyDown={onRailKey}>
        {items.map((it) => (
          <span key={it.id} aria-hidden="true" data-level={clampLevel(it.level)}
            className={["outline-tick", it.id === activeId && "is-active"].filter(Boolean).join(" ")} />
        ))}
      </div>
      <div ref={cardRef} className="outline-card" style={pos ?? undefined}>
        <nav aria-label={label}>
          <ul id={listId} className="outline-list" onKeyDown={onListKey}>
            {items.map((it, i) => (
              <li key={it.id} className={["outline-item", it.id === activeId && "is-active"].filter(Boolean).join(" ")}>
                <button type="button" className="outline-link" title={it.text} tabIndex={i === tabIndexAt ? 0 : -1}
                  aria-current={it.id === activeId ? "location" : undefined}
                  style={{ "--outline-level": clampLevel(it.level) }} onClick={() => choose(it.id)}>
                  {it.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
