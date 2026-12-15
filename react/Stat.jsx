/**
 * Stat — one KPI tile: label, big number, optional change.
 * @param {React.ReactNode} label
 * @param {React.ReactNode} value
 * @param {React.ReactNode} delta   e.g. "+12% 较上周"
 * @param {"up"|"down"|"flat"} trend  colours the delta (up = success, down = danger)
 */
export default function Stat({ label, value, delta, trend = "flat", className = "", ...props }) {
  return (
    <div className={["stat", className].filter(Boolean).join(" ")} {...props}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {delta != null && <div className={["stat-delta", trend !== "flat" ? `is-${trend}` : ""].filter(Boolean).join(" ")}>{delta}</div>}
    </div>
  );
}
