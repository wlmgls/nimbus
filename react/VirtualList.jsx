import { useState, useRef, useMemo, useCallback } from "react";

/**
 * VirtualList — windowed rendering for long lists. Two modes:
 *  - Fixed height:    pass `itemHeight` as a number (fast path, no measuring).
 *  - Variable height: omit `itemHeight`; rows are measured and offsets recomputed.
 * @param {any[]} items
 * @param {number} [itemHeight]      fixed row height in px (enables fixed mode)
 * @param {number} estimateHeight    starting guess for variable mode (default 48)
 * @param {number} height            viewport height in px
 * @param {number} overscan          extra rows above/below (default 6)
 * @param {(item, index)=>React.ReactNode} renderItem
 */
export default function VirtualList({ items = [], itemHeight, estimateHeight = 48, height = 320, overscan = 6, renderItem, className = "" }) {
  const fixed = typeof itemHeight === "number";
  const [scrollTop, setScrollTop] = useState(0);
  const [tick, setTick] = useState(0);
  const measured = useRef(new Map());

  const getH = useCallback(
    (i) => (fixed ? itemHeight : (measured.current.get(i) ?? estimateHeight)),
    [fixed, itemHeight, estimateHeight]
  );

  // cumulative offsets: offsets[i] = top of row i; offsets[n] = total height
  const offsets = useMemo(() => {
    const arr = new Float64Array(items.length + 1);
    for (let i = 0; i < items.length; i++) arr[i + 1] = arr[i] + getH(i);
    return arr;
  }, [items.length, tick, getH]);

  const total = offsets[items.length] || 0;

  // binary search: first row whose bottom edge is below scrollTop
  const findStart = (top) => {
    let lo = 0, hi = items.length - 1, res = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (offsets[mid + 1] > top) { res = mid; hi = mid - 1; } else lo = mid + 1;
    }
    return res;
  };

  const start = Math.max(0, findStart(scrollTop) - overscan);
  let end = start;
  while (end < items.length && offsets[end] < scrollTop + height) end++;
  end = Math.min(items.length, end + overscan);

  const measure = useCallback((i, el) => {
    if (fixed || !el) return;
    const h = el.getBoundingClientRect().height;
    if (h && measured.current.get(i) !== h) { measured.current.set(i, h); setTick((t) => t + 1); }
  }, [fixed]);

  const rows = [];
  for (let i = start; i < end; i++) {
    rows.push(
      <div key={i} className="vlist-item" role="listitem"
        ref={fixed ? undefined : (el) => measure(i, el)}
        style={{ top: offsets[i], ...(fixed ? { height: itemHeight } : {}) }}>
        {renderItem ? renderItem(items[i], i) : String(items[i])}
      </div>
    );
  }

  return (
    <div className={`vlist${fixed ? "" : " vlist-auto"} ${className}`.trim()} style={{ height }} role="list"
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}>
      <div className="vlist-inner" style={{ height: total }}>{rows}</div>
    </div>
  );
}
