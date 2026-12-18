import Icon from "./Icon.jsx";
import { statusIconParts } from "./icons.js";

/**
 * StatusIcon — one run state as a circle-framed icon in its status colour.
 * @param {"idle"|"queued"|"running"|"loading"|"background"|"pending"|"warning"|"failed"|"paused"|"limit"|"stopped"|"done"} status
 * @param {"xl"|number|string} size  same as Icon
 * @param {string} label  accessible name (role="img"); without it the icon is aria-hidden
 */
export default function StatusIcon({ status = "idle", size, label, className = "", ...props }) {
  const p = statusIconParts(status, { className });
  const a11y = label ? { role: "img", "aria-label": label, "aria-hidden": undefined } : {};
  return <Icon name={p.name} size={size} spin={p.spin} className={p.className} {...a11y} {...props} />;
}
