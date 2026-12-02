# Nimbus Design System

一套多主题设计系统,内置 4 套配色:**Stripe**(紫渐变亮) · **Dark**(暖灰暗) · **Pink**(粉嫩) · **Neutral**(暖灰浅色)。单一来源的 token 驱动一份组件样式库和一套 React 组件,任何页面引入即用,切换主题只需改 `data-theme` 一个属性。

---

## 目录结构

```
nimbus/
├── package.json          # 可 npm install（exports 映射，名为 nimbus-ds）
├── tokens/
│   ├── tokens.json        # 机器可读的 token（Figma / Tokens Studio / 多端同步）
│   └── tokens.css         # CSS 变量（样式唯一来源，4 主题 + 布局/图标/图表 token）
├── css/
│   └── nimbus.css         # 组件样式库，只消费 token，可被任意页面引入
├── react/
│   ├── index.js           # 桶文件，统一导出所有组件
│   ├── tokens.js          # JS 端 token + 主题切换助手
│   └── *.jsx              # Button / Input / Select / Table / Modal / Drawer …
├── types/
│   └── index.d.ts         # TypeScript 类型声明
├── docs/
│   ├── index.html         # 组件文档站（引用 tokens.css + nimbus.css）
│   ├── components.md      # 组件 API 参考
│   └── design-tokens.md   # token 参考 + 语义分层 + Figma 同步 + 对比度
├── examples/
│   └── chat.html          # 示例应用：AI 助手对话页
├── CHANGELOG.md
└── CONTRIBUTING.md
```

## 三层架构

1. **Token 层** (`tokens/`) — 颜色、字号、间距、圆角、阴影的唯一来源。改这里,全系统生效。
2. **样式层** (`css/nimbus.css`) — 所有组件的 class 样式,只读 token 变量,不写死任何值。
3. **组件层** (`react/`) — React 封装,渲染对应 class,带类型化 props 和状态逻辑。

---

## 快速开始

### 纯 HTML / 任意框架

```html
<html data-theme="light">       <!-- 或 data-theme="dark" -->
  <head>
    <link rel="stylesheet" href="tokens/tokens.css" />
    <link rel="stylesheet" href="css/nimbus.css" />
  </head>
  <body>
    <button class="btn btn-primary">主要操作</button>
    <span class="badge badge-success"><span class="dot"></span>已上线</span>
  </body>
</html>
```

### React

```jsx
import "nimbus/tokens/tokens.css";
import "nimbus/css/nimbus.css";
import { Button, Select, Table, toggleTheme } from "nimbus/react";

export default function App() {
  return (
    <>
      <Button variant="primary" onClick={toggleTheme}>切换主题</Button>
      <Select options={["工程团队", "设计团队", "产品团队"]} defaultValue="产品团队" />
    </>
  );
}
```

### 切换主题

主题由 `<html data-theme="...">` 控制,可选值:`light`(Stripe)、`dark`(暖灰暗)、`pink`、`neutral`。JS 端:

```js
import { setTheme, toggleTheme } from "nimbus/react";
setTheme("pink");     // 直接设定任意主题
toggleTheme();        // 在 light / dark 间快速切换
```

### Storybook 交互 playground

```bash
npm install
npm run storybook        # 本地 6006 端口打开交互文档
npm run build-storybook  # 构建静态站
```

打开后左侧是各组件的 stories,右侧 Controls 面板可实时改 props(playground),顶部工具栏可在 **4 套主题**间切换预览。stories 覆盖 Foundations(色板/图表色/字号)、Inputs、Data、Overlays。

---

## 设计原则

1. **单一来源** — 一切视觉值都来自 token,组件永不写死颜色或尺寸。
2. **一致优于创意** — 系统存在的意义是让团队不必重复造轮子。
3. **约束内的灵活** — 组件可组合,而非僵硬。
4. **文档即存在** — 没有文档的组件等于不存在。

---

## Token 速查

| 类别 | 关键变量 | 浅色(Stripe) | 暗色(dark) |
|------|----------|--------------|--------------|
| 主色 | `--primary` | `#635bff`(渐变) | `#4c7df5` |
| 背景 | `--bg` / `--bg-elev` | `#f6f9fc` / `#fff` | `#1e1e1d` / `#1e1e1d` |
| 文字 | `--text-strong` / `--text` | `#0a2540` / `#3c4a5e` | `#ececea` / `#c9c9c4` |
| 边框 | `--border` | `#e6ebf1` | `#2e2e2c` |
| 圆角 | `--radius` / `--radius-lg` | `8 / 12px` | `6 / 8px` |
| 阴影 | `--shadow-card` | 柔和多层 | 无(靠边框) |
| 语义 | `--success/warning/danger/info` | — | — |
| 状态 | `--status-running/unread/attention/attention-halo/error/paused/done` | `var(--primary)` / `#0f9d8a` / `#c98a1b` / `#f6e7cc` / `#d93b3b` / `#8a8a83` / `#2e9e5b` | `var(--primary)` / `#2cc4ae` / `#d9a03a` / `#3a2f1c` / `#f07068` / `#85857e` / `#3fb871` |
| 状态光晕 / 分隔 / 行态 | `--status-done-halo` / `--status-error-halo` / `--divider` / `--bg-hover` / `--bg-selected` | `#d7eedf` / `#f6d5d5` / `#ededea` / `#f4f4f2` / `#f0f0ee` | `#1f3a2a` / `#3d2020` / `#2a2a28` / `#262624` / `#2a2a28` |
| 助手正文 / 卡内嵌底 / 分段选中项 | `--text-prose` / `--bg-inset` / `--seg-on` | `#3c4a5e` / `#eef3f8` / `#ffffff` | `#d6d6d1` / `#2a2a28` / `#3a3a38` |
| 对话时间线刻度 | `--timeline-tick` | `#d8e0ea`(同 `--border-strong`) | `#3a3a38` |
| 发送键不可用底色 | `--send-disabled` | `#d8e0ea`(同 `--border-strong`) | `#3a3a38` |
| 分段选中项投影 / 输入框投影 | `--shadow-seg` / `--shadow-composer` | 同 `--shadow-card` / 同 `--shadow-input` | `0 1px 2px rgba(0,0,0,.4)` / `0 8px 28px rgba(0,0,0,.45)` |
| 遮罩 / 焦点环 / 小圆角 / 整圆角 / 小字号 / 紧行高 | `--scrim` / `--shadow-focus` / `--shadow-focus-sm` / `--radius-xs` / `--radius-full` / `--fs-2xs` / `--lh-none` | `rgba(5,5,12,.55)` / `0 0 0 3px var(--ring)` / `0 0 0 2px var(--ring)` / `4px` / `999px` / `11px` / `1` | 同左(`--radius-xs` 在 pink 为 `6px`;`--scrim`、`--fs-2xs`、`--lh-none` 为全局) |
| 布局 | `--bp-*` 断点 · `--container-*` 容器宽 · `--z-*` 层级 · `--control-sm/md/lg` 控件高(按钮、输入框、选择器) · `--modal-sm/md/lg` 对话框宽 · `--dot-sm/md/lg` 状态点尺寸 | 主题无关(全局) | 同左 |

完整定义见 `tokens/tokens.json` 与 `tokens/tokens.css`。

> **flex/grid 不是 token** —— 它们是布局机制。token 管的是布局用到的*值*:间距(`--sp-*` 当 gap)、断点、容器宽度、z-index 层级。布局用 `.container / .stack / .cluster / .grid-auto / .grid-2` 这几个原语,而不是每处各写 flex/grid。

---

## 组件清单

| 组件 | Class | React | 变体 / 说明 |
|------|-------|-------|-------------|
| Button | `.btn .btn-*` | `<Button>` | primary / secondary / ghost / danger · sm/md/lg · loading |
| Input | `.field .input` | `<Input>` | 默认 / 聚焦 / 禁用 / 错误 + hint |
| Select | `.select` | `<Select>` | 自定义下拉,取代原生 select |
| Checkbox/Radio/RadioGroup/Switch | `.check` `.radio-group` `.switch` | `<Checkbox> <Radio> <RadioGroup> <Switch>` | 受控 / 非受控 |
| Badge | `.badge .badge-*` | `<Badge>` | neutral / primary / success / warning / danger |
| Card | `.card` | `<Card>` | 头/体/脚插槽 |
| Tabs | `.tabs .tab` | `<Tabs>` | 受控切换 |
| Alert | `.alert .alert-*` | `<Alert>` | info / success / warning / danger |
| Modal | `.overlay .modal` | `<Modal>` | 遮罩 + Esc 关闭 |
| Toast | `.toast` | — | 见 docs 示例(命令式) |
| Tooltip | `.tooltip` | `<Tooltip>` | 悬停提示 |
| Table | `.table-wrap table.data` | `<Table>` | 主色表头 · 斑马纹 · 行 hover |
| Avatar | `.avatar` | `<Avatar> <AvatarGroup>` | 图片 / 文字 · md/lg · 叠层 |
| Pagination | `.pagination` | `<Pagination>` | 省略号折叠 |
| Progress / Skeleton / Empty | — | `<Progress> <Skeleton> <Empty>` | 加载与空态 |
| Textarea | `.textarea` | `<Textarea>` | 多行输入 + 错误态 |
| Slider | `.slider` | `<Slider>` | 范围滑块 |
| Accordion | `.accordion` | `<Accordion>` | 折叠面板,可多开 |
| Drawer | `.drawer` | `<Drawer>` | 侧边抽屉,焦点陷阱 |
| Popover / Menu | `.popover` `.menu` | `<Popover> <Menu>` | 浮层 / 动作菜单 |
| Icon | `.icon` | `<Icon>` | token 尺寸图标集 |
| DataTable | `.datatable` | `<DataTable>` | 排序 + 筛选 + 分页 |
| Tree | `.tree` | `<Tree>` | 层级展开/选中 |
| CommandPalette | `.cmdk` | `<CommandPalette>` | ⌘K 命令面板,筛选+键盘 |
| VirtualList | `.vlist` | `<VirtualList>` | 长列表虚拟滚动(万级) |
| RichEditor | `.editor` | `<RichEditor>` | 富文本编辑器(工具栏) |
| Prose | `.prose` | — | Markdown / 富文本 / 多媒体排版 |
| IconButton | `.icon-btn .icon-btn-*` | `<IconButton>` | 纯图标按钮 · xs/sm/md/lg · ghost / outline / primary · 方 / 圆 · active(aria-pressed) |
| ListItem | `.list-item` | `<ListItem>` | 列表行:前后插槽、副文本、悬停操作区、选中 / 禁用,整行可点 |
| SectionLabel | `.section-label` | `<SectionLabel>` | 列表分组标题,计数 + 悬停操作区 |
| StatusDot | `.status-dot .status-dot-*` | `<StatusDot>` | 七种状态 · 实心 / 空心 / 转圈 · sm/md/lg · 光晕 |
| Hint | `.hint .hint-*` | `<Hint>` | 小号说明行,图标 + default / warning / danger / success |
| Chip | `.chip .chip-*` | `<Chip>` | 可点 / 可移除 · tone · selected · sm/md |
| SegmentedControl | `.segmented` | `<SegmentedControl>` | 分段单选,受控 / 非受控 · sm/md · block · iconOnly |

完整 API 见 [`docs/components.md`](docs/components.md);token 与 Figma 同步见 [`docs/design-tokens.md`](docs/design-tokens.md)。所有交互组件均带可见焦点环、键盘操作,Modal/Drawer 有焦点陷阱,动画尊重 `prefers-reduced-motion`。

文字对比度按 WCAG AA 普通字号 4.5:1 核算:`--text-strong` / `--text` 在四个主题的 `--bg` / `--bg-subtle` / `--bg-elev` / `--bg-muted` 上均达标。低于 4.5 的组合如下(`--subtle` 用于占位与禁用态,不计入):

| 主题 | 组合 | 对比度 |
|------|------|--------|
| `light` | `--muted` / `--bg-subtle`、`--muted` / `--bg-muted` | 4.28 |
| `light` | `--primary` / `--bg` | 4.45 |
| `light` | `--primary` / `--bg-subtle`、`--primary` / `--bg-muted` | 4.21 |
| `neutral` | `--muted` / `--bg-muted` | 3.99 |
| `neutral` | `--primary` / `--bg-subtle` | 4.24 |
| `neutral` | `--primary` / `--bg-muted` | 3.69 |
| `neutral` | `--primary-soft-text` / `--primary-soft` | 4.27 |
| `dark` | `--primary` / `--bg`、`--primary` / `--bg-elev` | 4.42 |
| `dark` | `--primary` / `--bg-muted` | 3.70 |
| `dark` | `--on-primary` / `--primary` | 3.78 |
| `pink` | `--muted` / `--bg-muted` | 3.99 |
| `pink` | `--primary` / `--bg`、`--primary` / `--bg-elev` | 3.65 |
| `pink` | `--primary` / `--bg-subtle` | 3.26 |
| `pink` | `--primary` / `--bg-muted` | 2.74 |
| `pink` | `--on-primary` / `--primary` | 3.65 |

---

## 主题对照

| `data-theme` | 气质 | 主色 | 圆角 | 阴影 |
|--------------|------|------|------|------|
| `light` (Stripe) | 紫渐变、精致、温暖 | `#635bff` 渐变 | 8–16px | 柔和多层 |
| `dark` | 暖灰、低对比、朴素 | `#4c7df5` 纯色 | 6–8px | 几乎无 |
| `pink` | 粉嫩、柔和、可爱 | `#e0528c` 玫红渐变 | 10–20px | 粉调柔和 |
| `neutral` | 暖灰画布、极简、克制 | `#2f6beb` 蓝 | 6–12px | 极轻 |

---

_Nimbus DS v1.5 · 单一来源 token + 组件样式库 + React 封装 + 文档 + 示例。_
