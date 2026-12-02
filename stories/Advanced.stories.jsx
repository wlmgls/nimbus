import { useState } from "react";
import { DataTable, Tree, CommandPalette, Badge, Button } from "../react/index.js";

export default { title: "Advanced/Heavy", tags: ["autodocs"] };

const ROWS = [
  { id: 1, name: "李明", role: "管理员", team: "工程", score: 92 },
  { id: 2, name: "王芳", role: "编辑者", team: "设计", score: 78 },
  { id: 3, name: "张伟", role: "访客", team: "产品", score: 65 },
  { id: 4, name: "刘洋", role: "编辑者", team: "工程", score: 88 },
  { id: 5, name: "陈静", role: "管理员", team: "市场", score: 71 },
  { id: 6, name: "赵磊", role: "访客", team: "运营", score: 95 },
];

export const DataTableSortFilter = {
  name: "DataTable — 排序/筛选/分页",
  render: () => (
    <DataTable
      pageSize={4}
      columns={[
        { key: "name", header: "成员", sortable: true },
        { key: "role", header: "角色", sortable: true },
        { key: "team", header: "团队", sortable: true },
        { key: "score", header: "评分", sortable: true, render: (r) => <Badge tone={r.score >= 85 ? "success" : r.score >= 70 ? "warning" : "danger"}>{r.score}</Badge> },
      ]}
      rows={ROWS}
    />
  ),
};

export const TreeView = {
  name: "Tree — 展开/选中",
  render: () => (
    <Tree
      defaultExpanded={["src", "comp"]}
      onSelect={() => {}}
      data={[
        { id: "src", label: "src", children: [
          { id: "comp", label: "components", children: [
            { id: "btn", label: "Button.jsx" },
            { id: "tbl", label: "Table.jsx" },
          ] },
          { id: "idx", label: "index.js" },
        ] },
        { id: "docs", label: "docs", children: [{ id: "readme", label: "README.md" }] },
        { id: "pkg", label: "package.json" },
      ]}
    />
  ),
};

export const CommandK = {
  name: "CommandPalette — ⌘K",
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>打开命令面板（或按 ⌘K / Ctrl+K）</Button>
        <CommandPalette open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}
          commands={[
            { label: "新建项目", shortcut: "⌘N", onRun: () => {} },
            { label: "切换到暗色主题", shortcut: "⌘D", onRun: () => document.documentElement.setAttribute("data-theme", "dark") },
            { label: "切换到浅色主题", shortcut: "⌘L", onRun: () => document.documentElement.setAttribute("data-theme", "light") },
            { label: "打开设置", shortcut: "⌘,", onRun: () => {} },
            { label: "退出登录", onRun: () => {} },
          ]} />
      </>
    );
  },
};
