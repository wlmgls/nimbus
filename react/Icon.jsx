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
  "help": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M6.2 6.2a2 2 0 0 1 3.7.7c0 1.3-1.9 1.7-1.9 2.8 M8 11.8v.01",
  "error": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M8 5v3.5 M8 11v.01",
  "star": "M8 2l1.85 3.75 4.15.6-3 2.92.71 4.13L8 11.45 4.29 13.4 5 9.27 2 6.35l4.15-.6z",
  "heart": "M8 13.5S2.5 9.8 2.5 6A3 3 0 0 1 8 4.3 3 3 0 0 1 13.5 6c0 3.8-5.5 7.5-5.5 7.5z",
  "calendar": "M3 4.5h10a1 1 0 0 1 1 1v7.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z M5.5 2.5v2 M10.5 2.5v2 M2 7.5h12",
  "location": "M13 7c0 3.8-5 7-5 7S3 10.8 3 7a5 5 0 0 1 10 0z M8 7m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0",
  "person": "M8 5.5m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0 M3 13.5a5 5 0 0 1 10 0",
  "phone": "M4 2.5h2.3l1.1 2.8-1.4 1.1a7.5 7.5 0 0 0 3.6 3.6l1.1-1.4 2.8 1.1V12a1.5 1.5 0 0 1-1.6 1.5A10.5 10.5 0 0 1 2.5 4.1 1.5 1.5 0 0 1 4 2.5z",
  "mail": "M2.5 4h11a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M2.5 5l5.5 3.8L13.5 5",
  "cart": "M2 3h1.8l1.4 6.5h6.6l1.2-4.5H4.5 M6 12.5m-.8 0a.8.8 0 1 0 1.6 0a.8.8 0 1 0 -1.6 0 M11 12.5m-.8 0a.8.8 0 1 0 1.6 0a.8.8 0 1 0 -1.6 0",
  "credit-card": "M2.5 4h11a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M1.5 7h13 M4 10h2.5",
  "arrow-right": "M3 8h10 M9.5 4.5L13 8l-3.5 3.5",
  "maximize": "M9.5 2.5H13.5V6.5 M13.5 2.5L9.5 6.5 M6.5 13.5H2.5V9.5 M2.5 13.5L6.5 9.5",
  "minimize": "M13.5 6.5H9.5V2.5 M9.5 6.5L13.5 2.5 M2.5 9.5H6.5V13.5 M6.5 9.5L2.5 13.5",
  "download": "M8 2.5v7.5 M4.5 6.5L8 10l3.5-3.5 M2.5 10.5V12a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-1.5",
  "copy": "M6.5 5.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1z M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2",
  "trash": "M2.5 4.5h11 M6.5 4.5V3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1.5 M4 4.5l.7 8.1a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9L12 4.5 M6.75 7v4 M9.25 7v4",
  "eye": "M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z M8 8m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
  "folder": "M2 4.5a1 1 0 0 1 1-1h3l1.5 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z",
  "file": "M9 2.5H4.5a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V5.5z M9 2.5v3h3",
  "image": "M3 2.5h10a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z M6 6.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M13.5 10.5l-3-3-7.5 6",
  "video": "M2.5 4h7.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H2.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M11 7l3.5-2v6L11 9",
  "clock": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M8 5v3l2 1.5",
  "send": "M14 2L7 9 M14 2l-4.5 12L7 9 2 6.5z",
  "fork": "M5 3.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0 M11 3.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0 M8 12.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0 M5 5v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V5 M8 8v3",
  "regenerate": "M13.5 8a5.5 5.5 0 1 1-1.6-3.9 M13.5 2.5v3h-3",
  "rewind": "M2.5 8a5.5 5.5 0 1 0 1.6-3.9 M2.5 2.5v3h3 M8 5.5V8l1.75 1.25",
  "dots": "M3.5 8m-.9 0a.9.9 0 1 0 1.8 0a.9.9 0 1 0 -1.8 0 M8 8m-.9 0a.9.9 0 1 0 1.8 0a.9.9 0 1 0 -1.8 0 M12.5 8m-.9 0a.9.9 0 1 0 1.8 0a.9.9 0 1 0 -1.8 0",
  "home": "M2.5 7.5L8 3l5.5 4.5 M4 6.5V13h8V6.5 M6.75 13V9.75h2.5V13",
  "chat": "M3 3h10a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H7.5L4.5 14v-2.5H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z",
  "tasks": "M7.5 4h6 M7.5 8h6 M7.5 12h6 M2.5 4l1 1 2-2 M2.5 8l1 1 2-2 M2.5 12l1 1 2-2",
  "workflow": "M3 2.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z M10 9.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5z M4.5 6.5v3a2 2 0 0 0 2 2h3",
  "bolt": "M9 1.5L3.5 9H8l-1 5.5L12.5 7H8z",
  "files": "M10 4.5V3a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5H5 M6.5 4.5h4.5l2 2v6.5a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5z M11 4.5v2h2",
  "settings": "M12.69 6.57L14.28 6.78L14.28 9.22L12.69 9.43L12.33 10.30L13.31 11.58L11.58 13.31L10.30 12.33L9.43 12.69L9.22 14.28L6.78 14.28L6.57 12.69L5.70 12.33L4.42 13.31L2.69 11.58L3.67 10.30L3.31 9.43L1.72 9.22L1.72 6.78L3.31 6.57L3.67 5.70L2.69 4.42L4.42 2.69L5.70 3.67L6.57 3.31L6.78 1.72L9.22 1.72L9.43 3.31L10.30 3.67L11.58 2.69L13.31 4.42L12.33 5.70z M8 8m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
  "sliders": "M2.5 4.5h6 M11.5 4.5h2 M2.5 11.5h2 M7.5 11.5h6 M10 4.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0 M6 11.5m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0",
  "sidebar": "M3 2.5h10a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z M6.5 2.5v11",
  "panel-right": "M3 2.5h10a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z M9.5 2.5v11",
  "panel-right-open": "M3 2.5h10a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z M9.5 2.5v11 M6.5 6.25L4.75 8l1.75 1.75",
  "panel-right-close": "M3 2.5h10a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z M9.5 2.5v11 M4.75 6.25L6.5 8l-1.75 1.75",
  "arrow-left": "M13 8H3 M6.5 4.5L3 8l3.5 3.5",
  "chevron-left": "M10 4L6 8l4 4",
  "chevron-up": "M4 10l4-4 4 4",
  "pen": "M10.5 2.75l2.75 2.75L6 12.75l-3.25.5.5-3.25z M9 4.25L11.75 7",
  "link": "M6.75 9.25a2.5 2.5 0 0 0 3.54 0l2-2a2.5 2.5 0 0 0-3.54-3.54l-.75.75 M9.25 6.75a2.5 2.5 0 0 0-3.54 0l-2 2a2.5 2.5 0 0 0 3.54 3.54l.75-.75",
  "folder-open": "M2 11.5V4.5a1 1 0 0 1 1-1h3l1.5 1.5H12a1 1 0 0 1 1 1V7 M2 11.5l1.55-3.9A1 1 0 0 1 4.48 7H14a.5.5 0 0 1 .47.68l-1.6 4.66a1 1 0 0 1-.94.66H2.5a.5.5 0 0 1-.5-.5z",
  "circle-check": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M5.5 8.25l1.75 1.75L10.75 6.5",
  "circle-x": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M6 6l4 4 M10 6l-4 4",
  "circle": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
  "loader": "M8 2a6 6 0 1 0 6 6",
  "globe": "M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M2 8h12 M8 2c1.8 1.7 2.5 3.8 2.5 6S9.8 12.3 8 14C6.2 12.3 5.5 10.2 5.5 8S6.2 3.7 8 2z",
};

/**
 * Icon
 * @param {"check"|"close"|"chevron-down"|"chevron-right"|"search"|"plus"|"info"|"warning"|"menu"|"external"|"help"|"error"|"star"|"heart"|"calendar"|"location"|"person"|"phone"|"mail"|"cart"|"credit-card"|"arrow-right"|"maximize"|"minimize"|"download"|"copy"|"trash"|"eye"|"folder"|"file"|"image"|"video"|"clock"|"send"|"fork"|"regenerate"|"rewind"|"dots"|"home"|"chat"|"tasks"|"workflow"|"bolt"|"files"|"settings"|"sliders"|"sidebar"|"panel-right"|"panel-right-open"|"panel-right-close"|"arrow-left"|"chevron-left"|"chevron-up"|"pen"|"link"|"folder-open"|"circle-check"|"circle-x"|"circle"|"loader"|"globe"} name
 * @param {number|string} size  overrides the token size
 * @param {"default"|"muted"|"primary"|"attention"|"success"|"danger"} tone
 * @param {boolean} spin  rotate continuously (.icon-spin), e.g. name="loader" for a running state
 */
export default function Icon({ name, size, tone = "default", spin = false, className = "", ...props }) {
  const d = PATHS[name] || "";
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"
      className={["icon", tone !== "default" ? `icon-${tone}` : "", spin ? "icon-spin" : "", className].filter(Boolean).join(" ")}
      style={size ? { width: size, height: size } : undefined}
      {...props}>
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
