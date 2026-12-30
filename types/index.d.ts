// Nimbus Design System — React component type declarations.
import * as React from "react";

export type Variant = "primary" | "accent" | "secondary" | "ghost" | "danger" | "danger-quiet";
export type Size = "sm" | "md" | "lg";
export type Tone = "neutral" | "primary" | "success" | "warning" | "danger" | "info";
export type AlertTone = "info" | "success" | "warning" | "danger" | "neutral";
export type ThemeName = "light" | "dark" | "pink" | "neutral" | "oat" | "clay" | "mint";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  tone?: "default" | "inverse";
  size?: Size;
  loading?: boolean;
}
export const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  size?: "sm" | "md";
  fieldClassName?: string;
  leading?: React.ReactNode;
}
export const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  fieldClassName?: string;
}
export const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;

export interface SelectOption<V = string> { value: V; label: React.ReactNode; icon?: React.ReactNode; description?: React.ReactNode; disabled?: boolean; }
export interface SelectProps<V = string> {
  options?: (string | SelectOption<V>)[]; value?: V; defaultValue?: V; onChange?: (value: V) => void;
  placeholder?: string; size?: "sm" | "md"; className?: string;
}
export function Select<V = string>(props: SelectProps<V>): React.ReactElement;

export interface ComboboxProps {
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}
export const Combobox: React.FC<ComboboxProps>;

export interface DatePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "min" | "max"> {
  value?: Date | string;
  defaultValue?: Date | string;
  onChange?: (isoDate: string, date: Date) => void;
  placeholder?: string;
  min?: Date | string;
  max?: Date | string;
  label?: React.ReactNode;
  disabled?: boolean;
  error?: React.ReactNode;
  locale?: string;
  id?: string;
  className?: string;
}
export const DatePicker: React.ForwardRefExoticComponent<DatePickerProps & React.RefAttributes<HTMLInputElement>>;

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: React.ReactNode; variant?: "default" | "button" | "card"; description?: React.ReactNode; error?: React.ReactNode; }
export const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLInputElement>>;
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: React.ReactNode; name?: string; variant?: "default" | "button" | "card"; description?: React.ReactNode; }
export const Radio: React.FC<RadioProps>;
export interface RadioOption<V = any> { value: V; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean; }
export interface RadioGroupProps<V = any> extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  name?: string;
  label?: React.ReactNode;
  options?: (string | RadioOption<V>)[];
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  variant?: "default" | "button" | "card";
  direction?: "vertical" | "horizontal";
  error?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}
export function RadioGroup<V = any>(props: RadioGroupProps<V> & React.RefAttributes<HTMLDivElement>): React.ReactElement;
export interface CheckboxGroupProps<V = any> extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: React.ReactNode;
  options?: (string | RadioOption<V>)[];
  value?: V[];
  defaultValue?: V[];
  onChange?: (value: V[]) => void;
  error?: React.ReactNode;
  disabled?: boolean;
  direction?: "vertical" | "horizontal";
  variant?: "default" | "button" | "card";
  className?: string;
}
export function CheckboxGroup<V = any>(props: CheckboxGroupProps<V> & React.RefAttributes<HTMLDivElement>): React.ReactElement;
export interface SwitchProps { checked?: boolean; defaultChecked?: boolean; onChange?: (v: boolean) => void; label?: React.ReactNode; disabled?: boolean; }
export const Switch: React.FC<SwitchProps>;

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: React.ReactNode;
  value?: number;
  onChange?: (v: number) => void;
  showValue?: boolean;
  error?: React.ReactNode;
}
export const Slider: React.ForwardRefExoticComponent<SliderProps & React.RefAttributes<HTMLInputElement>>;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> { tone?: Tone; dot?: boolean; shape?: "pill" | "rect"; size?: "sm" | "md"; icon?: React.ReactNode; }
export const Badge: React.FC<BadgeProps>;

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode; headerExtra?: React.ReactNode; footer?: React.ReactNode; variant?: "default" | "flat"; tone?: "default" | "attention" | "danger";
  /** Rendered as the card's first child, outside .card-body; pass a <CardActions>. */
  actions?: React.ReactNode;
}
export const Card: React.FC<CardProps>;

export interface TabItem {
  key: string; label?: React.ReactNode; content?: React.ReactNode; icon?: React.ReactNode; closable?: boolean;
  /** Spread onto `.tab` before the component's own props (data-*, title, aria-label…). */
  attrs?: Record<string, unknown>;
  /** Appended to `.tab`. */
  className?: string;
  /** aria-label of this item's close button; falls back to `TabsProps.closeLabel`. */
  closeLabel?: string;
  /** Rendered inside `.tab-ic` after the icon, only when `icon` is set; not read out — put its meaning in `attrs`. */
  marker?: React.ReactNode;
}
export interface TabsOverflowContext { count: number; hiddenKeys: string[]; items: TabItem[]; value: string | undefined; select: (key: string) => void; }
export interface TabsProps {
  items?: TabItem[]; defaultActive?: string; value?: string; onChange?: (key: string) => void;
  variant?: "underline" | "pill"; size?: "sm" | "md";
  onClose?: (key: string) => void; closeLabel?: string;
  overflow?: boolean; renderOverflow?: (ctx: TabsOverflowContext) => React.ReactNode;
  leading?: React.ReactNode; trailing?: React.ReactNode; className?: string;
}
export const Tabs: React.FC<TabsProps>;

export interface AccordionItem { key: string; title: React.ReactNode; content: React.ReactNode; }
export interface AccordionProps { items: AccordionItem[]; defaultOpen?: string[]; multiple?: boolean; }
export const Accordion: React.FC<AccordionProps>;

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> { tone?: AlertTone; title?: React.ReactNode; size?: "sm" | "md"; shape?: "rect" | "pill"; icon?: React.ReactNode | false; action?: React.ReactNode; elevated?: boolean; bodyTitle?: string; }
export const Alert: React.FC<AlertProps>;

/** size: sm confirms one thing, md is for filling in or choosing, lg is for long content to read. */
export interface ModalProps { open: boolean; onClose?: () => void; title?: React.ReactNode; description?: React.ReactNode; footer?: React.ReactNode; size?: Size; children?: React.ReactNode; }
export const Modal: React.FC<ModalProps>;

export interface DrawerProps { open: boolean; onClose?: () => void; side?: "right" | "left"; title?: React.ReactNode; footer?: React.ReactNode; children?: React.ReactNode; }
export const Drawer: React.FC<DrawerProps>;

export interface PopoverProps { trigger: React.ReactNode; children?: React.ReactNode; align?: "start" | "center" | "end"; }
export const Popover: React.FC<PopoverProps>;

export interface MenuItemDef { label?: React.ReactNode; onSelect?: () => void; danger?: boolean; disabled?: boolean; separator?: boolean; icon?: React.ReactNode; selected?: boolean; }
export interface MenuProps {
  trigger?: React.ReactNode; items?: MenuItemDef[]; align?: "start" | "end";
  open?: boolean; onOpenChange?: (open: boolean) => void; anchorPoint?: { x: number; y: number }; className?: string;
  label?: string;
}
export const Menu: React.FC<MenuProps>;
export interface OutlineItem { id: string; text: string; level: 1 | 2 | 3 | 4 | 5 | 6; }
export interface OutlineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> { items: OutlineItem[]; activeId?: string | null; onSelect?: (id: string) => void; label?: string; density?: "comfortable" | "compact"; sticky?: boolean; closeOnSelect?: boolean; openDelay?: number; closeDelay?: number; }
export const Outline: React.FC<OutlineProps>;

export interface TableColumn<T = any> {
  key: string;
  header: React.ReactNode;
  render?: (row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
  nowrap?: boolean;
  width?: string;
}
export interface TableProps<T = any> { columns: TableColumn<T>[]; rows: T[]; variant?: "default" | "plain" | "subtle" | "brand"; className?: string; }
export const Table: React.FC<TableProps>;

export interface DataTableColumn<T = any> extends TableColumn<T> { sortable?: boolean; }
export interface DataTableProps<T = any> { columns: DataTableColumn<T>[]; rows: T[]; searchable?: boolean; pageSize?: number; variant?: "default" | "plain" | "subtle" | "brand"; }
export const DataTable: React.FC<DataTableProps>;

export interface TreeNode { id: string; label: React.ReactNode; children?: TreeNode[]; }
export interface TreeProps { data: TreeNode[]; defaultExpanded?: string[]; onSelect?: (node: TreeNode) => void; }
export const Tree: React.FC<TreeProps>;

export interface Command { id?: string; label: string; shortcut?: string; icon?: React.ReactNode; onRun?: () => void; }
export interface CommandPaletteProps { open: boolean; onClose?: () => void; onOpen?: () => void; commands: Command[]; placeholder?: string; }
export const CommandPalette: React.FC<CommandPaletteProps>;

export interface VirtualListProps<T = any> {
  items: T[];
  /** Fixed row height (px). Omit to enable measured variable-height mode. */
  itemHeight?: number;
  /** Starting guess for variable-height mode. */
  estimateHeight?: number;
  height?: number;
  overscan?: number;
  renderItem?: (item: T, index: number) => React.ReactNode;
  className?: string;
}
export const VirtualList: React.FC<VirtualListProps>;

export interface RichEditorProps {
  defaultValue?: string;
  onChange?: (html: string) => void;
  placeholder?: string;
}
export const RichEditor: React.FC<RichEditorProps>;

export interface AvatarProps extends React.HTMLAttributes<HTMLElement> { initials?: string; src?: string; size?: "sm" | "md" | "lg"; tone?: "primary" | "success" | "warning" | "danger" | "info" | "neutral"; /** Solid background with white text; overrides tone. */ color?: string; }
export const Avatar: React.FC<AvatarProps>;
export const AvatarGroup: React.FC<React.HTMLAttributes<HTMLDivElement>>;

export interface PaginationProps { total: number; page: number; onChange?: (p: number) => void; }
export const Pagination: React.FC<PaginationProps>;

export interface ProgressProps { value?: number; color?: string; }
export const Progress: React.FC<ProgressProps>;
export interface SkeletonProps { width?: number | string; height?: number | string; radius?: number | string; style?: React.CSSProperties; }
export const Skeleton: React.FC<SkeletonProps>;
export interface EmptyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> { glyph?: React.ReactNode; title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; }
export const Empty: React.FC<EmptyProps>;
export interface TooltipProps { content: React.ReactNode; children?: React.ReactNode; }
export const Tooltip: React.FC<TooltipProps>;
export type SpinnerSize = "xs" | "sm" | "md";
export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> { size?: SpinnerSize; /** Accessible name, same as aria-label (default "加载中"). */ label?: string; }
export const Spinner: React.FC<SpinnerProps>;

export type IconTone = "default" | "muted" | "primary" | "attention" | "success" | "danger";
export interface IconProps extends React.SVGAttributes<SVGSVGElement> { name: IconName; /** "xl" = big nav icon (--icon-xl, 24-grid art where drawn); a number or CSS length sets width and height. Inside AppShell railSize="lg" the default is "xl". */ size?: "xl" | number | string; tone?: IconTone; /** Rotate continuously (.icon-spin), e.g. with name="loader". */ spin?: boolean; }
export type IconName =
  | "check" | "close" | "chevron-down" | "chevron-right" | "search" | "plus" | "info" | "warning" | "menu" | "external"
  | "help" | "error" | "star" | "heart" | "calendar" | "location" | "person" | "phone" | "mail" | "cart" | "credit-card" | "arrow-right"
  | "maximize" | "minimize" | "download" | "copy" | "trash" | "eye" | "folder" | "file" | "image" | "video"
  | "clock" | "send" | "fork" | "regenerate" | "rewind" | "dots"
  | "home" | "chat" | "tasks" | "workflow" | "bolt" | "files" | "settings" | "sliders"
  | "sidebar" | "panel-right" | "panel-right-open" | "panel-right-close" | "arrow-left" | "chevron-left" | "chevron-up" | "pen"
  | "link" | "folder-open" | "circle-check" | "circle-x" | "circle" | "loader" | "globe"
  | "terminal" | "plug" | "canvas" | "flow"
  | "code" | "git-branch" | "git-commit" | "git-merge" | "git-pull-request" | "diff"
  | "bug" | "database" | "server" | "cloud" | "package" | "cpu"
  | "play" | "pause" | "stop" | "upload" | "filter" | "lock"
  | "key" | "shield" | "bell" | "sparkles" | "layers" | "hash"
  | "monitor" | "laptop" | "smartphone" | "tablet" | "keyboard" | "mouse"
  | "printer" | "hard-drive" | "memory" | "usb" | "headphones" | "mic"
  | "battery" | "power" | "wifi" | "wifi-off" | "bluetooth" | "signal"
  | "router" | "network" | "browser" | "activity" | "qr-code" | "gauge"
  | "sort" | "sort-asc" | "sort-desc" | "arrow-up" | "arrow-down" | "forward"
  | "reply" | "share" | "toggle-on" | "toggle-off" | "minus" | "undo"
  | "redo" | "refresh" | "save" | "eye-off" | "dots-vertical" | "grip"
  | "pin" | "bookmark" | "tag" | "archive" | "log-in" | "log-out"
  | "zoom-in" | "zoom-out" | "list" | "grid" | "clipboard" | "move"
  | "file-sheet" | "file-text" | "file-pdf" | "file-slides" | "volume" | "volume-off"
  | "circle-bolt" | "circle-dashed" | "circle-pause" | "circle-stop" | "circle-limit"
  | "money-bag";
export const Icon: React.FC<IconProps>;
export interface IconSvgOptions {
  /** Same as Icon size: "xl" = big nav icon; a number (px) or CSS length sets width and height. */
  size?: "xl" | number | string;
  tone?: IconTone;
  spin?: boolean;
  /** Extra classes after the icon's own, like Icon className. */
  className?: string;
  /** Extra attributes on <svg>. Values are escaped; false, null and undefined are left out; true writes the bare name. */
  attrs?: Record<string, string | number | boolean | null | undefined>;
}
/** The <svg> that <Icon name={name} /> renders, as an HTML string. No React; runs in plain Node (also as "nimbus-ds/icons"). Throws on an unknown name or tone. */
export function iconSvg(name: IconName, options?: IconSvgOptions): string;
/** Every icon name. */
export const ICON_NAMES: readonly IconName[];
/** Default Icon size for a subtree; AppShell railSize="lg" provides "xl" for its rail. */
export const IconSizeContext: React.Context<IconProps["size"] | undefined>;

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "xs" | "sm" | "md" | "lg"; variant?: "ghost" | "outline" | "primary"; tone?: "default" | "inverse"; shape?: "circle" | "square"; active?: boolean; label?: string;
}
export const IconButton: React.ForwardRefExoticComponent<IconButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface ToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible name (aria-label). */
  label?: string;
  /** Where the controls sit. Default "start". */
  align?: "start" | "end";
  /** Space between controls (--sp-*). Default 1. */
  gap?: "1" | "2" | "3";
}
export const Toolbar: React.ForwardRefExoticComponent<ToolbarProps & React.RefAttributes<HTMLDivElement>>;
export interface CardActionsProps extends Omit<ToolbarProps, "align"> {
  /** Background the bar fades from. auto follows the host: .card → --bg-elev, .table-wrap → --table-head-bg; page → --bg for content with no frame. */
  surface?: "auto" | "elev" | "page" | "table";
  /** Any CSS colour for the fade (e.g. "#fff" behind a white SVG); wins over surface. */
  bg?: string;
  /** Outer radius of the host. Default var(--radius-lg); the bar's top corners use radius − 1px. */
  radius?: string;
  /** A nimbus theme for the bar alone, e.g. "light" over a white SVG in any app theme: the fade comes from that theme's --bg-elev and the buttons take its colours. */
  theme?: ThemeName;
  /** What shows the bar. "card" (default): hovering anywhere on the host. "corner": only hovering the top right corner around the buttons; the fill is a small rounded block behind the buttons, not a full-width fade. "none": never on hover, only with `visible` or keyboard focus (also on touch screens). */
  reveal?: "card" | "corner" | "none";
  /** Keep the bar shown, e.g. while a menu opened from it is open. */
  visible?: boolean;
}
export const CardActions: React.ForwardRefExoticComponent<CardActionsProps & React.RefAttributes<HTMLDivElement>>;

export interface ListItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  leading?: React.ReactNode; description?: React.ReactNode; trailing?: React.ReactNode; actions?: React.ReactNode;
  selected?: boolean; disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  as?: "div" | "li"; mainProps?: Record<string, unknown>;
}
export const ListItem: React.FC<ListItemProps>;
export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> { count?: React.ReactNode; actions?: React.ReactNode; }
export const SectionLabel: React.FC<SectionLabelProps>;

export type DotStatus = "running" | "unread" | "attention" | "error" | "paused" | "done" | "neutral";
export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: DotStatus; variant?: "solid" | "ring" | "spin"; size?: "sm" | "md" | "lg"; halo?: boolean; label?: string;
}
export const StatusDot: React.FC<StatusDotProps>;

export type RunStatus = "idle" | "queued" | "running" | "loading" | "background" | "pending" | "warning" | "failed" | "paused" | "limit" | "stopped" | "done";
export interface StatusIconProps extends React.SVGAttributes<SVGSVGElement> {
  status?: RunStatus; size?: "xl" | number | string; label?: string;
}
export const StatusIcon: React.FC<StatusIconProps>;
export interface StatusIconSvgOptions { size?: "xl" | number | string; label?: string; className?: string; attrs?: Record<string, string | number | boolean | null | undefined>; }
export function statusIconSvg(status: RunStatus, options?: StatusIconSvgOptions): string;
export const STATUS_ICONS: Readonly<Record<RunStatus, IconName>>;
export const STATUS_NAMES: readonly RunStatus[];

export interface HintProps extends React.HTMLAttributes<HTMLParagraphElement> { icon?: React.ReactNode; tone?: "default" | "warning" | "danger" | "success"; }
export const Hint: React.FC<HintProps>;

export interface ChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onClick"> {
  icon?: React.ReactNode; tone?: "primary" | "success" | "warning" | "danger" | "info"; selected?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void; onRemove?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  removeLabel?: string; disabled?: boolean; size?: "sm" | "md";
  meta?: React.ReactNode; removeProps?: Record<string, unknown>;
}
export const Chip: React.FC<ChipProps>;

export interface ChipOption<V = any> { value: V; label: React.ReactNode; disabled?: boolean; }
export interface ChipGroupProps<V = any> extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: React.ReactNode;
  options?: (string | ChipOption<V>)[];
  value?: V[];
  defaultValue?: V[];
  onChange?: (value: V[]) => void;
  multiple?: boolean;
  error?: React.ReactNode;
  disabled?: boolean;
  size?: "sm" | "md";
  className?: string;
}
export function ChipGroup<V = any>(props: ChipGroupProps<V> & React.RefAttributes<HTMLDivElement>): React.ReactElement;

export interface SegmentedOption<V = string> { value: V; label: string; icon?: React.ReactNode; disabled?: boolean; }
export interface SegmentedControlProps<V = string> {
  options?: SegmentedOption<V>[]; value?: V; defaultValue?: V; onChange?: (value: V) => void;
  size?: "sm" | "md"; block?: boolean; iconOnly?: boolean; label?: string; className?: string;
}
export function SegmentedControl<V = string>(props: SegmentedControlProps<V>): React.ReactElement;

export interface DividerProps extends React.HTMLAttributes<HTMLElement> {
  orientation?: "horizontal" | "vertical";
}
export const Divider: React.FC<DividerProps>;

export interface DescriptionListItem {
  term: React.ReactNode;
  description: React.ReactNode;
}
export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items?: DescriptionListItem[];
  size?: "sm" | "md";
}
export const DescriptionList: React.FC<DescriptionListProps>;

export type SpaceToken = "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10" | "12";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type FlexJustify = "start" | "center" | "end" | "between" | "around" | "evenly";
export interface StackProps extends React.HTMLAttributes<HTMLElement> {
  gap?: SpaceToken;
  align?: FlexAlign;
  justify?: FlexJustify;
  as?: React.ElementType;
}
export const Stack: React.FC<StackProps>;
export interface ClusterProps extends StackProps {
  wrap?: boolean;
}
export const Cluster: React.FC<ClusterProps>;
export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Icon column on the far left; use AppRailItem. */
  rail?: React.ReactNode;
  /** List column between the rail and the main card. */
  sidebar?: React.ReactNode;
  /** Title bar at the top of the main card. */
  header?: React.ReactNode;
  /** panel (default): sidebar and main share one framed white panel; split: sidebar on the page background, main alone is a card. */
  layout?: "panel" | "split";
  /** "lg" = big rail: fixed 80px wide, 52px buttons, 32px icons (sized for the macOS 26 window buttons, 60px). Default "md". */
  railSize?: "md" | "lg";
  /** Big rail only: every AppRailItem shows its label under the icon (72 × 56 buttons, 26px icons, 12px text up to 68px wide, items 8px apart). Default false. */
  railLabels?: boolean;
}
export const AppShell: React.FC<AppShellProps>;
export interface AppRailItemProps extends React.HTMLAttributes<HTMLElement> {
  active?: boolean;
  label: string;
  /** Show the label under the icon (big rail only). Defaults to AppShell railLabels. Long labels end in an ellipsis. */
  showLabel?: boolean;
  /** Count badge on the icon's top right corner, e.g. an unread count. Hidden when null, false or 0. */
  badge?: React.ReactNode;
  badgeTone?: "unread" | "running" | "attention" | "error" | "paused" | "done";
  /** Spinner in the badge's place while something behind this entry is running. A shown badge wins. */
  busy?: boolean;
  as?: React.ElementType;
  href?: string;
}
export const RailLabelsContext: React.Context<boolean>;
export const AppRailItem: React.FC<AppRailItemProps>;
export const AppRailSpacer: React.FC;

export type TextVariant = "display" | "page" | "heading" | "title-lg" | "title" | "body" | "label" | "ui" | "caption";
export type TextTone = "default" | "inherit" | "muted" | "strong" | "subtle" | "attention" | "success" | "danger";
export type TextWeight = "regular" | "medium" | "semibold";
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  tone?: TextTone;
  weight?: TextWeight;
  as?: React.ElementType;
  truncate?: boolean;
}
export const Text: React.FC<TextProps>;

// theme helpers
/** "system" follows prefers-color-scheme (light/dark) until another theme is set. */
// SideNav
export const SideNav: React.FC<React.HTMLAttributes<HTMLElement>>;
export const SideNavSection: React.FC<React.HTMLAttributes<HTMLDivElement>>;
export interface NavItemProps extends React.HTMLAttributes<HTMLElement> { icon?: React.ReactNode; active?: boolean; count?: number | string; href?: string; }
export const NavItem: React.FC<NavItemProps>;

// Steps
export type StepStatus = "done" | "running" | "waiting" | "error" | "todo";
export const Steps: React.FC<React.OlHTMLAttributes<HTMLOListElement>>;
export interface StepProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> { status?: StepStatus; title?: React.ReactNode; desc?: React.ReactNode; meta?: React.ReactNode; mark?: React.ReactNode; }
export const Step: React.FC<StepProps>;

// Stat
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> { label?: React.ReactNode; value?: React.ReactNode; delta?: React.ReactNode; trend?: "up" | "down" | "flat"; }
export const Stat: React.FC<StatProps>;

// SettingRow
export interface SettingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> { title?: React.ReactNode; description?: React.ReactNode; }
export const SettingRow: React.FC<SettingRowProps>;

// Kbd
export interface KbdProps extends React.HTMLAttributes<HTMLElement> { keys?: React.ReactNode[]; }
export const Kbd: React.FC<KbdProps>;

export function setTheme(name: ThemeName | "system"): void;
export function getTheme(): ThemeName;
export function toggleTheme(): ThemeName;
export function isFollowingSystem(): boolean;
export type FontScale = "sm" | "md" | "lg" | "xl";
/** Root size per level in px (1rem). */
export const FONT_SCALES: Record<FontScale, number>;
/** A level, a multiplier of 16px (0.75–1.5), or null for the browser default. Not persisted. */
export function setFontScale(scale: FontScale | number | null): void;
/** Current root size as a multiplier of 16px. */
export function getFontScale(): number;
/** Design px to on-screen px at the current scale. */
export function remToPx(px: number): number;
export type Platform = "mac" | "win" | "linux";
/** Sets data-platform on <html>: room for frameless window controls (mac left, win right) and thin scrollbars on Windows. "auto" detects; null removes. */
export function setPlatform(name: Platform | "auto" | null): void;
export function getPlatform(): Platform | null;
/** Best guess from the browser. Prefer the value your shell reports. */
export function detectPlatform(): Platform;
declare const tokens: Record<string, any>;
export { tokens };
