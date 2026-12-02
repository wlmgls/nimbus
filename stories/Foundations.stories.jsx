export default { title: "Foundations/Tokens", tags: ["autodocs"] };

const Swatch = ({ name, v }) => (
  <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
    <div style={{ height: 48, background: `var(${v})` }} />
    <div style={{ padding: "6px 10px", fontSize: 12 }}>
      <b style={{ display: "block", color: "var(--text-strong)" }}>{name}</b>
      <span style={{ color: "var(--subtle)", fontFamily: "var(--font-mono)" }}>{v}</span>
    </div>
  </div>
);

export const Palette = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 12 }}>
      {[["primary", "--primary"], ["success", "--success"], ["warning", "--warning"], ["danger", "--danger"],
        ["info", "--info"], ["text", "--text-strong"], ["muted", "--bg-muted"], ["border", "--border-strong"]]
        .map(([n, v]) => <Swatch key={v} name={n} v={v} />)}
    </div>
  ),
};

export const ChartColors = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 56, borderRadius: "var(--radius)", background: `var(--chart-${i + 1})` }} title={`--chart-${i + 1}`} />
      ))}
    </div>
  ),
};

export const Typography = {
  render: () => (
    <div style={{ display: "grid", gap: 10, color: "var(--text)" }}>
      <div style={{ fontSize: "var(--fs-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>页面主标题 2xl</div>
      <div style={{ fontSize: "var(--fs-xl)", fontWeight: 600, color: "var(--text-strong)" }}>区块标题 xl</div>
      <div style={{ fontSize: "var(--fs-md)" }}>正文 Body md — 默认阅读字号</div>
      <div style={{ fontSize: "var(--fs-sm)", color: "var(--muted)" }}>辅助说明 sm</div>
      <div style={{ fontSize: "var(--fs-xs)", color: "var(--subtle)" }}>标签 xs</div>
    </div>
  ),
};
