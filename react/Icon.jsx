import { createContext, useContext } from "react";
import { iconParts } from "./icons.js";
// Icon — single component, token-sized SVG set. Drawings live in icons.js (shared with iconSvg).

/** Default icon size for an area, e.g. AppShell railSize="lg" sets "xl" for the rail. */
export const IconSizeContext = createContext(undefined);

/**
 * Icon
 * @param {"check"|"close"|"chevron-down"|"chevron-right"|"search"|"plus"|"info"|"warning"|"menu"|"external"|"help"|"error"|"star"|"heart"|"calendar"|"location"|"person"|"phone"|"mail"|"cart"|"credit-card"|"arrow-right"|"maximize"|"minimize"|"download"|"copy"|"trash"|"eye"|"folder"|"file"|"image"|"video"|"clock"|"send"|"fork"|"regenerate"|"rewind"|"dots"|"home"|"chat"|"tasks"|"workflow"|"bolt"|"files"|"settings"|"sliders"|"sidebar"|"panel-right"|"panel-right-open"|"panel-right-close"|"arrow-left"|"chevron-left"|"chevron-up"|"pen"|"link"|"folder-open"|"circle-check"|"circle-x"|"circle"|"loader"|"globe"|"terminal"|"plug"|"canvas"|"flow"|"code"|"git-branch"|"git-commit"|"git-merge"|"git-pull-request"|"diff"|"bug"|"database"|"server"|"cloud"|"package"|"cpu"|"play"|"pause"|"stop"|"upload"|"filter"|"lock"|"key"|"shield"|"bell"|"sparkles"|"layers"|"hash"|"monitor"|"laptop"|"smartphone"|"tablet"|"keyboard"|"mouse"|"printer"|"hard-drive"|"memory"|"usb"|"headphones"|"mic"|"battery"|"power"|"wifi"|"wifi-off"|"bluetooth"|"signal"|"router"|"network"|"browser"|"activity"|"qr-code"|"gauge"|"sort"|"sort-asc"|"sort-desc"|"arrow-up"|"arrow-down"|"forward"|"reply"|"share"|"toggle-on"|"toggle-off"|"minus"|"undo"|"redo"|"refresh"|"save"|"eye-off"|"dots-vertical"|"grip"|"pin"|"bookmark"|"tag"|"archive"|"log-in"|"log-out"|"zoom-in"|"zoom-out"|"list"|"grid"|"clipboard"|"move"|"file-sheet"|"file-text"|"file-pdf"|"file-slides"|"volume"|"volume-off"|"circle-bolt"|"circle-dashed"|"circle-pause"|"circle-stop"|"circle-limit"} name
 * @param {number|string} size  "xl" = big nav icon (24-grid art, --icon-xl); any other value overrides the width and height
 * @param {"default"|"muted"|"primary"|"attention"|"success"|"danger"} tone
 * @param {boolean} spin  rotate continuously (.icon-spin), e.g. name="loader" for a running state
 */
export default function Icon({ name, size, tone = "default", spin = false, className = "", ...props }) {
  const ctxSize = useContext(IconSizeContext);
  const p = iconParts(name, { size: size ?? ctxSize, tone, spin, className });
  return (
    <svg viewBox={p.viewBox} fill="none" aria-hidden="true" className={p.className} style={p.style} {...props}>
      <path d={p.d} stroke="currentColor" strokeWidth={p.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
