import { useState, useMemo } from "react";
import Pagination from "./Pagination.jsx";

/**
 * DataTable — Table with column sorting, global filter, and optional pagination.
 * @param {{key:string,header:React.ReactNode,sortable?:boolean,render?:(row)=>any,align?:"left"|"center"|"right",nowrap?:boolean,width?:string}[]} columns
 * @param {object[]} rows
 * @param {boolean} searchable
 * @param {number} pageSize  enables pagination when > 0
 * @param {"default"|"plain"|"subtle"|"brand"} variant  default: neutral grey header; plain: quiet header, no zebra / hover fill; subtle: grey header with strong text; brand: primary-filled header (the pre-1.10 default)
 */
export default function DataTable({ columns = [], rows = [], searchable = true, pageSize = 0, variant = "default" }) {
  const [sortKey, setSortKey] = useState(null);
  const [dir, setDir] = useState("asc");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const ql = q.toLowerCase();
    return rows.filter((r) => columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(ql)));
  }, [rows, q, columns]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const x = a[sortKey], y = b[sortKey];
      if (x == null) return 1; if (y == null) return -1;
      const r = (typeof x === "number" && typeof y === "number") ? x - y : String(x).localeCompare(String(y), "zh");
      return dir === "asc" ? r : -r;
    });
    return copy;
  }, [filtered, sortKey, dir]);

  const totalPages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const pageSafe = Math.min(page, totalPages);
  const view = pageSize ? sorted.slice((pageSafe - 1) * pageSize, pageSafe * pageSize) : sorted;

  const toggleSort = (c) => {
    if (!c.sortable) return;
    if (sortKey === c.key) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(c.key); setDir("asc"); }
    setPage(1);
  };

  return (
    <div className="datatable">
      {searchable && (
        <div className="datatable-toolbar">
          <input className="input" placeholder="搜索…" value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }} aria-label="搜索表格" />
          <span className="datatable-count">共 {sorted.length} 条</span>
        </div>
      )}
      <div className={variant === "plain" ? "table-wrap table-wrap-plain" : "table-wrap"}>
        <table className={["data", variant === "plain" ? "data-plain" : "", variant === "subtle" ? "data-subtle" : "", variant === "brand" ? "data-brand" : ""].filter(Boolean).join(" ")}>
          <thead>
            <tr>
              {columns.map((c) => {
                const isSorted = sortKey === c.key;
                const cls = [c.sortable ? "sortable" : "", c.align ? `cell-${c.align}` : "", c.nowrap ? "cell-nowrap" : ""].filter(Boolean).join(" ") || undefined;
                return (
                  <th key={c.key} className={cls}
                    style={c.width ? { width: c.width } : undefined}
                    aria-sort={isSorted ? (dir === "asc" ? "ascending" : "descending") : undefined}
                    onClick={() => toggleSort(c)}>
                    {c.header}
                    {c.sortable && <svg className="sort-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {view.length === 0
              ? <tr><td colSpan={columns.length}><div className="datatable-empty">无匹配数据</div></td></tr>
              : view.map((row, i) => (
                <tr key={row.id ?? i}>
                  {columns.map((c) => {
                    const cls = [c.align ? `cell-${c.align}` : "", c.nowrap ? "cell-nowrap" : ""].filter(Boolean).join(" ") || undefined;
                    return <td key={c.key} className={cls}>{c.render ? c.render(row) : row[c.key]}</td>;
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {pageSize > 0 && totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Pagination total={totalPages} page={pageSafe} onChange={setPage} />
        </div>
      )}
    </div>
  );
}
