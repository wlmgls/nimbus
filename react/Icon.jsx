// Icon — single component, token-sized SVG set. Add paths as needed.
const PATHS = {
  "check": "M3.5 8.5l3 3 6-7",
  "close": "M4 4l8 8M12 4l-8 8",
  "chevron-down": "M4 6l4 4 4-4",
  "chevron-right": "M6 4l4 4-4 4",
  "search": "M7 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M10 10l3.5 3.5",
  "plus": "M8 3v10M3 8h10",
  "info": "M8 7.5v4M8 4.6v.01 M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
  "warning": "M8 2.5l6 11H2z M8 6.5v3.2M8 11.5v.01",
  "menu": "M2.5 4.5h11M2.5 8h11M2.5 11.5h11",
  "external": "M6 3.5H3.5v9h9V10 M9.5 3.5H13V7 M13 3.5l-5.5 5.5",
};

/**
 * Icon
 * @param {"check"|"close"|"chevron-down"|"chevron-right"|"search"|"plus"|"info"|"warning"|"menu"|"external"} name
 * @param {number|string} size  overrides the token size
 */
export default function Icon({ name, size, className = "", ...props }) {
  const d = PATHS[name] || "";
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"
      className={["icon", className].filter(Boolean).join(" ")}
      style={size ? { width: size, height: size } : undefined}
      {...props}>
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
