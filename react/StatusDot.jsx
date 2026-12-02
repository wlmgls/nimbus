const HALO_STATUSES = ["done", "attention", "error"];

/**
 * StatusDot — small status indicator.
 * @param {"running"|"unread"|"attention"|"error"|"paused"|"done"|"neutral"} status
 * @param {"solid"|"ring"|"spin"} variant
 * @param {"sm"|"md"|"lg"} size  solid only; ring is always --dot-lg, spin always --icon-sm
 * @param {boolean} halo  only for done / attention / error, never for spin
 * @param {string} label  accessible name (role="img"); without it the dot is aria-hidden
 */
export default function StatusDot({ status = "neutral", variant = "solid", size = "sm", halo = false, label, className = "", ...props }) {
  const cls = [
    "status-dot",
    `status-dot-${status}`,
    variant !== "solid" && `status-dot-${variant}`,
    variant === "solid" && size !== "sm" && `status-dot-${size}`,
    halo && variant !== "spin" && HALO_STATUSES.includes(status) && "status-dot-halo",
    className,
  ].filter(Boolean).join(" ");
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" };
  return (
    <span className={cls} {...a11y} {...props}>
      {variant === "spin" && (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle className="status-dot-track" cx="8" cy="8" r="6" fill="none" strokeWidth="2" />
          <path className="status-dot-arc" d="M8 2a6 6 0 0 1 6 6" fill="none" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </span>
  );
}
