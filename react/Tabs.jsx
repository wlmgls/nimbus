import { useState, useRef, useLayoutEffect } from "react";
import Icon from "./Icon.jsx";
import Menu from "./Menu.jsx";

/**
 * Tabs — underline (default) or pill tab bar, optionally closable and overflow-aware.
 * @param {{key:string,label?:React.ReactNode,content?:React.ReactNode,icon?:React.ReactNode,closable?:boolean,attrs?:Record<string,unknown>,className?:string,closeLabel?:string,marker?:React.ReactNode}[]} items
 *   Per-item fields that apply to the `.tab` element only:
 *   - attrs: spread onto `.tab` first (data-*, title, aria-label…); role, aria-selected, tabIndex, className and handlers stay the component's.
 *   - className: appended to `.tab`.
 *   - closeLabel: aria-label of this item's close button; falls back to the Tabs `closeLabel`.
 *   - label null / undefined / "": icon-only tab — no `.tab-label`, `.tab` gets `tab-icon-only` (a hook, no CSS).
 *     Give it an accessible name via `attrs["aria-label"]`; the default overflow menu also uses that as its text.
 *   - marker: rendered after the icon inside `.tab-ic` as `.tab-marker`, only when `icon` is set. `.tab-ic` is
 *     aria-hidden, so the marker is never read out: put its meaning in `attrs.title` or `attrs["aria-label"]`.
 * @param {string} defaultActive  uncontrolled initial key
 * @param {string} value  controlled active key
 * @param {(key:string)=>void} onChange
 * @param {"underline"|"pill"} variant
 * @param {"sm"|"md"} size  ignored by pill
 * @param {(key:string)=>void} onClose  shows the close button on `closable` items; does not change the active tab
 * @param {boolean} overflow  hide tabs that do not fit and show a "+N" menu
 * @param {(ctx:{count:number,hiddenKeys:string[],items:any[],value:string,select:(key:string)=>void})=>React.ReactNode} renderOverflow
 */
export default function Tabs({ items = [], defaultActive, value, onChange, variant = "underline", size = "md",
  onClose, closeLabel = "关闭", overflow = false, renderOverflow,
  leading, trailing, className = "" }) {
  const [internal, setInternal] = useState(defaultActive ?? items[0]?.key);
  const [hiddenKeys, setHiddenKeys] = useState([]);
  const [, setTick] = useState(0);
  const listRef = useRef(null);
  const current = value ?? internal;
  const clipped = overflow ? hiddenKeys : [];

  const select = (key) => {
    if (key === current) return;
    setInternal(key);
    onChange?.(key);
  };

  // Runs after every render: a tab is hidden when its right edge passes the tablist's.
  useLayoutEffect(() => {
    if (!overflow) return;
    const R = listRef.current.getBoundingClientRect().right;
    const next = [];
    listRef.current.querySelectorAll(".tab").forEach((el, i) => {
      if (el.getBoundingClientRect().right > R + 0.5) next.push(items[i].key);
    });
    if (next.join("\u0000") !== hiddenKeys.join("\u0000")) setHiddenKeys(next);
  });

  // Only schedules a re-render; measuring here would close over the first render's items and hiddenKeys.
  useLayoutEffect(() => {
    if (!overflow) return;
    const ro = new ResizeObserver(() => setTick((n) => n + 1));
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [overflow]);

  const count = clipped.length;
  let overflowControl = null;
  if (count > 0) {
    overflowControl = renderOverflow
      ? renderOverflow({ count, hiddenKeys: clipped, items, value: current, select })
      : (
        <Menu align="end"
          trigger={<button type="button" className="tabs-more" aria-label={`还有 ${count} 个标签页`}>+{count}</button>}
          items={items.map((it) => ({ label: it.label || it.attrs?.["aria-label"], icon: it.icon, selected: it.key === current, onSelect: () => select(it.key) }))} />
      );
  }

  return (
    <div className={["tabs-root", className].filter(Boolean).join(" ")}>
      <div className="tabs-bar">
        {leading}
        <div ref={listRef} role="tablist"
          className={["tabs", variant === "pill" && "tabs-pill", size === "sm" && "tabs-sm", overflow && "tabs-overflow"].filter(Boolean).join(" ")}>
          {items.map((it) => {
            const closable = !!(it.closable && onClose);
            const iconOnly = it.label == null || it.label === "";
            return (
              <div {...it.attrs} key={it.key} role="tab" aria-selected={current === it.key} tabIndex={0}
                className={["tab", current === it.key && "active", closable && "tab-closable", iconOnly && "tab-icon-only", clipped.includes(it.key) && "tab-clipped", it.className].filter(Boolean).join(" ")}
                onClick={() => select(it.key)}
                onKeyDown={(e) => {
                  // Keys pressed on the close button bubble here; preventDefault on its Enter would cancel its click.
                  if (e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(it.key); }
                  else if (e.key === "Delete" && closable) onClose(it.key);
                }}>
                {it.icon && (
                  <span className="tab-ic" aria-hidden="true">
                    {it.icon}
                    {it.marker && <span className="tab-marker">{it.marker}</span>}
                  </span>
                )}
                {!iconOnly && <span className="tab-label">{it.label}</span>}
                {closable && (
                  <button type="button" className="tab-close" aria-label={it.closeLabel ?? closeLabel}
                    onClick={(e) => { e.stopPropagation(); onClose(it.key); }}>
                    <Icon name="close" className="icon-sm" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
        {overflowControl}
        {trailing}
      </div>
      {items.map((it) => it.content !== undefined && (
        <div key={it.key} className="tab-panel" role="tabpanel" hidden={current !== it.key}>
          {it.content}
        </div>
      ))}
    </div>
  );
}
