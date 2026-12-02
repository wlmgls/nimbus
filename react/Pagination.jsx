/**
 * Pagination
 * @param {number} total  total page count
 * @param {number} page   current (1-based)
 * @param {(p:number)=>void} onChange
 */
export default function Pagination({ total = 1, page = 1, onChange }) {
  const go = (p) => { if (p >= 1 && p <= total && p !== page) onChange?.(p); };
  const pages = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  return (
    <div className="pagination">
      <button className="page-btn" disabled={page === 1} onClick={() => go(page - 1)}>‹</button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`e${i}`} className="page-btn" style={{ border: "none", cursor: "default" }}>…</span>
        ) : (
          <button key={p} className={`page-btn${p === page ? " active" : ""}`} onClick={() => go(p)}>{p}</button>
        )
      )}
      <button className="page-btn" disabled={page === total} onClick={() => go(page + 1)}>›</button>
    </div>
  );
}
