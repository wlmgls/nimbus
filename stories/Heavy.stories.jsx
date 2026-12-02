import { useState } from "react";
import { VirtualList, RichEditor, Badge, Avatar } from "../react/index.js";

export default { title: "Advanced/VirtualList & Editor", tags: ["autodocs"] };

const BIG = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `用户 ${i + 1}`,
  score: Math.floor(Math.random() * 100),
}));

export const TenThousandRows = {
  name: "VirtualList — 一万行",
  render: () => (
    <div>
      <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 0 }}>10,000 行,但 DOM 里只有可视的十几行。</p>
      <VirtualList
        items={BIG}
        itemHeight={48}
        height={360}
        renderItem={(item) => (
          <>
            <Avatar initials={item.name.slice(-1)} color="var(--chart-1)" />
            <span style={{ color: "var(--text-strong)", fontWeight: 500 }}>{item.name}</span>
            <span style={{ marginLeft: "auto" }}>
              <Badge tone={item.score >= 70 ? "success" : item.score >= 40 ? "warning" : "danger"}>{item.score}</Badge>
            </span>
          </>
        )}
      />
    </div>
  ),
};

const LOREM = ["短消息。", "这是一条中等长度的内容，占两三行的高度，用来演示不定高行的测量。",
  "很长的一条：设计系统里的虚拟列表需要在行高不固定时也能正确计算偏移——每行渲染后被测量，累积偏移用二分查找定位可视区，滚动依旧顺滑。这条特意写长一点，让它换行占据更多垂直空间。", "又一条短的。"];
const VAR = Array.from({ length: 5000 }, (_, i) => ({ id: i, text: `#${i + 1} · ${LOREM[i % LOREM.length]}` }));

export const VariableHeight = {
  name: "VirtualList — 不定高行",
  render: () => (
    <div>
      <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 0 }}>5,000 行,行高不一。省略 itemHeight 即进入测量式变高模式。</p>
      <VirtualList
        items={VAR}
        estimateHeight={64}
        height={360}
        renderItem={(item) => (
          <span style={{ color: "var(--text)", lineHeight: 1.6 }}>{item.text}</span>
        )}
      />
    </div>
  ),
};

export const Editor = {
  name: "RichEditor — 富文本",
  render: () => {
    const [html, setHtml] = useState("");
    return (
      <div style={{ display: "grid", gap: 12, maxWidth: 640 }}>
        <RichEditor
          defaultValue="<h2>欢迎</h2><p>试试工具栏:<b>加粗</b>、<i>斜体</i>、列表、引用……</p>"
          onChange={setHtml}
        />
        <details>
          <summary style={{ color: "var(--muted)", fontSize: 13, cursor: "pointer" }}>查看输出 HTML</summary>
          <pre style={{ fontSize: 12, color: "var(--muted)", whiteSpace: "pre-wrap", fontFamily: "var(--font-mono)" }}>{html}</pre>
        </details>
      </div>
    );
  },
};
