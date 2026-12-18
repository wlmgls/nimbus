import { useState } from "react";
import { IconButton, ListItem, SectionLabel, StatusDot, StatusIcon, Hint, Chip, SegmentedControl, Icon, Toolbar, CardActions } from "../react/index.js";

export default { title: "Primitives", tags: ["autodocs"] };

const row = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" };

export const IconButtons = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={row}>
        <IconButton size="xs" label="更多"><Icon name="menu" /></IconButton>
        <IconButton size="sm" label="更多"><Icon name="menu" /></IconButton>
        <IconButton label="更多"><Icon name="menu" /></IconButton>
        <IconButton size="lg" label="更多"><Icon name="menu" /></IconButton>
      </div>
      <div style={row}>
        <IconButton label="搜索"><Icon name="search" /></IconButton>
        <IconButton variant="outline" label="搜索"><Icon name="search" /></IconButton>
        <IconButton variant="primary" label="新建"><Icon name="plus" /></IconButton>
        <IconButton variant="primary" shape="circle" size="lg" label="新建"><Icon name="plus" /></IconButton>
        <IconButton active label="已固定"><Icon name="check" /></IconButton>
        <IconButton disabled label="不可用"><Icon name="close" /></IconButton>
      </div>
    </div>
  ),
};

export const CardActionBar = {
  name: "Toolbar / CardActions",
  render: () => {
    const bar = (props) => (
      <CardActions label="卡片操作" {...props}>
        <IconButton size="sm" label="下载"><Icon name="download" /></IconButton>
        <IconButton size="sm" label="放大"><Icon name="maximize" /></IconButton>
      </CardActions>
    );
    const chart = <div style={{ height: "6rem", borderRadius: "var(--radius)", background: "var(--primary-soft)" }} />;
    return (
      <div className="stack" style={{ "--gap": "var(--sp-4)", maxWidth: "32rem" }}>
        <Toolbar label="编辑">
          <IconButton size="sm" label="复制"><Icon name="copy" /></IconButton>
          <IconButton size="sm" label="重新生成"><Icon name="regenerate" /></IconButton>
          <IconButton size="sm" label="删除"><Icon name="trash" /></IconButton>
        </Toolbar>
        <div className="card">{bar()}<div className="card-body">{chart}</div></div>
        <div className="table-wrap">{bar()}<table className="data"><thead><tr><th>商品</th><th>销量</th></tr></thead><tbody><tr><td>帆布包</td><td>128</td></tr></tbody></table></div>
        <div className="card">{bar({ theme: "light" })}<div style={{ background: "#fff", height: "8rem" }} /></div>
        <div className="card-actions-host">{bar({ surface: "page" })}{chart}</div>
      </div>
    );
  },
};

export const ListItems = {
  render: () => (
    <div style={{ display: "grid", gap: 2, maxWidth: 320 }}>
      <ListItem leading={<Icon name="info" />} onClick={() => {}}>普通行</ListItem>
      <ListItem leading={<Icon name="check" />} selected onClick={() => {}}>选中行</ListItem>
      <ListItem leading={<Icon name="search" />} description="上次打开 · 昨天" onClick={() => {}}>带副文本的行</ListItem>
      <ListItem
        leading={<StatusDot status="running" />}
        trailing="3 分钟前"
        actions={<IconButton size="xs" label="更多"><Icon name="menu" /></IconButton>}
        onClick={() => {}}
      >
        带 trailing 与操作区的行
      </ListItem>
    </div>
  ),
};

export const SectionLabels = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <SectionLabel count={3} actions={<IconButton size="xs" label="新建"><Icon name="plus" /></IconButton>}>置顶</SectionLabel>
      <SectionLabel count={0}>最近</SectionLabel>
    </div>
  ),
};

export const StatusIcons = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={row}>
        {["idle", "queued", "running", "loading", "background", "pending", "warning", "failed", "paused", "limit", "stopped", "done"].map((s) => <StatusIcon key={s} status={s} label={s} />)}
      </div>
      <div style={row}>
        {["play", "pause", "stop", "refresh", "close"].map((n) => <Icon key={n} name={n} />)}
      </div>
    </div>
  ),
};

export const StatusDots = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={row}>
        {["running", "unread", "attention", "error", "paused", "done", "neutral"].map((s) => <StatusDot key={s} status={s} size="md" label={s} />)}
      </div>
      <div style={row}>
        <StatusDot status="done" size="sm" />
        <StatusDot status="done" size="md" />
        <StatusDot status="done" size="lg" />
        <StatusDot status="paused" variant="ring" />
        <StatusDot status="running" variant="spin" label="运行中" />
      </div>
      <div style={row}>
        <StatusDot status="done" halo />
        <StatusDot status="attention" halo />
        <StatusDot status="error" halo />
      </div>
    </div>
  ),
};

export const Hints = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <Hint>默认说明文字</Hint>
      <Hint icon={<Icon name="info" />}>带图标的说明</Hint>
      <Hint tone="warning" icon={<Icon name="warning" />}>额度即将用完</Hint>
      <Hint tone="danger">连接失败</Hint>
      <Hint tone="success" icon={<Icon name="check" />}>已保存</Hint>
    </div>
  ),
};

export const Chips = {
  render: () => {
    const [on, setOn] = useState(["a"]);
    const [tags, setTags] = useState(["设计", "前端", "评审"]);
    const toggle = (k) => setOn((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={row}>
          {[["a", "全部"], ["b", "未读"], ["c", "已完成"]].map(([k, l]) => (
            <Chip key={k} selected={on.includes(k)} onClick={() => toggle(k)}>{l}</Chip>
          ))}
        </div>
        <div style={row}>
          {tags.map((t) => <Chip key={t} onRemove={() => setTags((cur) => cur.filter((x) => x !== t))}>{t}</Chip>)}
        </div>
        <div style={row}>
          <Chip tone="primary">primary</Chip>
          <Chip tone="success">success</Chip>
          <Chip tone="warning">warning</Chip>
          <Chip tone="danger">danger</Chip>
          <Chip tone="info" icon={<Icon name="info" />}>info</Chip>
          <Chip size="sm">sm</Chip>
          <Chip disabled onClick={() => {}} onRemove={() => {}}>禁用</Chip>
        </div>
      </div>
    );
  },
};

export const Segmented = {
  render: () => {
    const [view, setView] = useState("list");
    const [range, setRange] = useState(7);
    const views = [
      { value: "list", label: "列表", icon: <Icon name="menu" /> },
      { value: "search", label: "搜索", icon: <Icon name="search" /> },
      { value: "info", label: "详情", icon: <Icon name="info" />, disabled: true },
    ];
    return (
      <div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
        <SegmentedControl label="视图" options={views} value={view} onChange={setView} />
        <SegmentedControl label="视图" iconOnly options={views} value={view} onChange={setView} />
        <SegmentedControl label="时间范围" size="sm" options={[{ value: 1, label: "1 天" }, { value: 7, label: "7 天" }, { value: 30, label: "30 天" }]} value={range} onChange={setRange} />
        <SegmentedControl label="视图" block options={views} value={view} onChange={setView} />
      </div>
    );
  },
};
