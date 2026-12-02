/**
 * Table — data table with primary-colored header.
 * @param {{key:string,header:string,render?:(row)=>any}[]} columns
 * @param {object[]} rows
 */
export default function Table({ columns = [], rows = [], className = "", ...props }) {
  return (
    <div className="table-wrap">
      <table className={["data", className].filter(Boolean).join(" ")} {...props}>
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
