/**
 * Kbd — a keyboard key. Pass `keys` for a shortcut: <Kbd keys={["⌘", "K"]} />
 */
export default function Kbd({ keys, children, className = "", ...props }) {
  if (Array.isArray(keys)) {
    return (
      <span className={["kbd-group", className].filter(Boolean).join(" ")} {...props}>
        {keys.map((k, i) => <kbd key={i} className="kbd">{k}</kbd>)}
      </span>
    );
  }
  return <kbd className={["kbd", className].filter(Boolean).join(" ")} {...props}>{children}</kbd>;
}
