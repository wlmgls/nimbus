import { useState } from "react";
import { Badge, Table, Card, Avatar, AvatarGroup, Pagination, Accordion, Tabs, Icon } from "../react/index.js";

export default { title: "Data/Display", tags: ["autodocs"] };

export const Badges = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Badge tone="neutral" dot>草稿</Badge>
      <Badge tone="primary" dot>进行中</Badge>
      <Badge tone="success" dot>已上线</Badge>
      <Badge tone="warning" dot>待审核</Badge>
      <Badge tone="danger" dot>已驳回</Badge>
    </div>
  ),
};

export const BadgeVariants = {
  render: () => (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <Badge tone="info" dot>同步中</Badge>
      <Badge tone="info" shape="rect">rect</Badge>
      <Badge tone="success" size="sm">sm</Badge>
      <Badge tone="primary" shape="rect" size="sm" icon={<svg viewBox="0 0 16 16"><path d="M3 8l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}>已校验</Badge>
    </div>
  ),
};

export const DataTable = {
  render: () => (
    <Table
      columns={[
        { key: "name", header: "成员" },
        { key: "role", header: "角色" },
        { key: "status", header: "状态", render: (r) => <Badge tone={r.tone} dot>{r.status}</Badge> },
        { key: "active", header: "最近活跃" },
      ]}
      rows={[
        { id: 1, name: "李明", role: "管理员", status: "活跃", tone: "success", active: "2 分钟前" },
        { id: 2, name: "王芳", role: "编辑者", status: "离开", tone: "warning", active: "1 小时前" },
        { id: 3, name: "张伟", role: "访客", status: "离线", tone: "neutral", active: "3 天前" },
      ]}
    />
  ),
};

export const PlainTable = {
  render: () => (
    <Table
      variant="plain"
      columns={[
        { key: "name", header: "成员" },
        { key: "role", header: "角色" },
        { key: "active", header: "最近活跃" },
      ]}
      rows={[
        { id: 1, name: "李明", role: "管理员", active: "2 分钟前" },
        { id: 2, name: "王芳", role: "编辑者", active: "1 小时前" },
        { id: 3, name: "张伟", role: "访客", active: "3 天前" },
      ]}
    />
  ),
};

export const FlatCard = {
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Card variant="flat" title="今日概览" headerExtra={<Badge tone="info" size="sm">实时</Badge>} footer="更新于 2 分钟前">
        平铺卡片：无阴影、大圆角、紧凑的头部与页脚。
      </Card>
    </div>
  ),
};

export const Avatars = {
  render: () => (
    <AvatarGroup>
      <Avatar initials="李" color="#635bff" />
      <Avatar initials="王" color="#15be53" />
      <Avatar initials="张" color="#f5a623" />
      <Avatar initials="+5" color="var(--subtle)" />
    </AvatarGroup>
  ),
};

export const Paginated = {
  render: () => {
    const [page, setPage] = useState(1);
    return <Pagination total={12} page={page} onChange={setPage} />;
  },
};

export const Panels = {
  render: () => (
    <div style={{ display: "grid", gap: 24, maxWidth: 480 }}>
      <Tabs items={[
        { key: "a", label: "概览", content: "概览面板内容" },
        { key: "b", label: "成员", content: "成员面板内容" },
        { key: "c", label: "设置", content: "设置面板内容" },
      ]} />
      <Accordion multiple items={[
        { key: "1", title: "如何切换主题？", content: "设置 data-theme 或调用 setTheme()。" },
        { key: "2", title: "如何自定义品牌色？", content: "改 tokens.css 里的 --primary 相关变量即可。" },
      ]} />
    </div>
  ),
};

export const PillTabs = {
  render: () => {
    const [items, setItems] = useState([
      { key: "home", label: "首页", icon: <Icon name="menu" /> },
      { key: "search", label: "搜索结果", icon: <Icon name="search" />, closable: true },
      { key: "doc", label: "需求文档", icon: <Icon name="info" />, closable: true },
      { key: "link", label: "外部链接", icon: <Icon name="external" />, closable: true },
    ]);
    const [value, setValue] = useState("search");
    const close = (key) => {
      const i = items.findIndex((it) => it.key === key);
      const next = items.filter((it) => it.key !== key);
      setItems(next);
      if (key === value) setValue((next[i] ?? next[i - 1])?.key);
    };
    return <Tabs variant="pill" items={items} value={value} onChange={setValue} onClose={close} />;
  },
};

export const OverflowTabs = {
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Tabs variant="pill" overflow items={["概览", "成员", "权限", "账单", "集成", "日志", "通知", "高级设置"].map((label, i) => ({ key: String(i), label }))} />
    </div>
  ),
};

export const SmallTabs = {
  render: () => (
    <Tabs size="sm" items={[
      { key: "a", label: "全部", content: "全部内容" },
      { key: "b", label: "未读", content: "未读内容" },
      { key: "c", label: "已归档", content: "已归档内容" },
    ]} />
  ),
};
