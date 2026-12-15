/**
 * Table — data table with primary-colored, subtle, or plain header.
 * @param {{key:string,header:React.ReactNode,render?:(row)=>any,align?:"left"|"center"|"right",nowrap?:boolean,width?:string}[]} columns
 * @param {object[]} rows
 * @param {"default"|"plain"|"subtle"} variant  plain: quiet header, no zebra / hover fill; subtle: light neutral header
 */
const cellClass = (c) => [c.align ? `cell-${c.align}` : "", c.nowrap ? "cell-nowrap" : ""].filter(Boolean).join(" ") || undefined;

export default function Table({ columns = [], rows = [], variant = "default", className = "", ...props }) {
  const plain = variant === "plain";
  const subtle = variant === "subtle";
  return (
    <div className={["table-wrap", plain ? "table-wrap-plain" : ""].filter(Boolean).join(" ")}>
      <table className={["data", plain ? "data-plain" : "", subtle ? "data-subtle" : "", className].filter(Boolean).join(" ")} {...props}>
        <thead>
          <tr>{columns.map((c) => <th key={c.key} className={cellClass(c)} style={c.width ? { width: c.width } : undefined}>{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id ?? i}>
              {columns.map((c) => <td key={c.key} className={cellClass(c)}>{c.render ? c.render(row) : row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
