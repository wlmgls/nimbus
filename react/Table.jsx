/**
 * Table — data table with primary-colored header.
 * @param {{key:string,header:string,render?:(row)=>any}[]} columns
 * @param {object[]} rows
 * @param {"default"|"plain"} variant  plain: quiet header, no zebra / hover fill
 */
export default function Table({ columns = [], rows = [], variant = "default", className = "", ...props }) {
  const plain = variant === "plain";
  return (
    <div className={["table-wrap", plain ? "table-wrap-plain" : ""].filter(Boolean).join(" ")}>
      <table className={["data", plain ? "data-plain" : "", className].filter(Boolean).join(" ")} {...props}>
        <thead>
          <tr>{columns.map((c) => <th key={c.key}>{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id ?? i}>
              {columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
