# Nimbus Design System

一套多主题设计系统,内置 6 套配色:**Stripe**(紫渐变亮) · **Dark**(暖灰暗) · **Pink**(粉嫩) · **Neutral**(暖灰浅色) · **Oat 燕麦**(米色 + 柔紫) · **Clay 陶土**(米色 + 橙棕)。单一来源的 token 驱动一份组件样式库和一套 React 组件,任何页面引入即用,切换主题只需改 `data-theme` 一个属性。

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

主题由 `<html data-theme="...">` 控制,可选值:`light`(Stripe)、`dark`(暖灰暗)、`pink`、`neutral`、`oat`(燕麦)、`clay`(陶土)、`mint`(薄荷)。不写 `data-theme` 时默认就是 `light`。JS 端:

```js
import { setTheme, toggleTheme } from "nimbus/react";
setTheme("pink");     // 直接设定任意主题
toggleTheme();        // 在 light / dark 间快速切换
setTheme("system");   // 跟随系统深浅色,系统切换时自动跟着变,直到再设定别的主题
```

### 调整整体字号

所有尺寸 token(字号、行高、间距、控件高度、图标)都是 rem,改根字号就能把整个界面一起放大缩小,1px 边框和阴影不变。档位:`sm` 14px(小)、`md` 16px(中,默认)、`lg` 18px(大)、`xl` 20px(特大)。

```js
import { setFontScale, remToPx } from "nimbus/react";
setFontScale("lg");   // 或 <html data-font-scale="lg">
setFontScale(1.1);    // 任意倍数,0.75–1.5
setFontScale(null);   // 回到浏览器默认
remToPx(44);          // 设计稿 px 换算成当前档位下的屏幕 px
```

nimbus 不保存用户的选择,请在 app 设置里存下来,启动时在首次渲染前调用。app 自己的样式也请用 token 或 rem,不要写 px,否则不会跟着缩放。

### Storybook 交互 playground

```bash
npm install
npm run storybook        # 本地 6006 端口打开交互文档
npm run build-storybook  # 构建静态站
```

打开后左侧是各组件的 stories,右侧 Controls 面板可实时改 props(playground),顶部工具栏可在 **6 套主题**和 **4 档字号**间切换预览。stories 覆盖 Foundations(色板/图表色/字号)、Inputs、Data、Overlays。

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
| 主色 | `--primary` | `#5146e5` | `#4c7df5` |
| 背景(画布 / 卡片 / 浮层) | `--bg` / `--bg-elev` / `--bg-overlay` | `#f7f7fb` / `#fff` / `#fff` | `#141414` / `#1e1e1d` / `#262624` |
| 文字 | `--text-strong` / `--text` | `#1e1c35` / `#44425c` | `#ececea` / `#c9c9c4` |
| 边框 | `--border` | `#e6e6f0` | `#2e2e2c` |
| 圆角 | `--radius` / `--radius-lg` | `8 / 12px` | `6 / 8px` |
| 阴影 | `--shadow-card` | 柔和多层 | 无(靠边框) |
| 语义 | `--success/warning/danger/info` | — | — |
| 状态 | `--status-running/unread/attention/attention-halo/error/paused/done` | `var(--primary)` / `#0f9d8a` / `#c98a1b` / `#f6e7cc` / `#d93b3b` / `#8a88a2` / `#2e9e5b` | `var(--primary)` / `#2cc4ae` / `#d9a03a` / `#3a2f1c` / `#f07068` / `#85857e` / `#3fb871` |
| 状态光晕 / 分隔 / 行态 | `--status-done-halo` / `--status-error-halo` / `--divider` / `--bg-hover` / `--bg-selected` | `#d7eedf` / `#f6d5d5` / `#ececf4` / `#ededf6` / `#e7e6f4` | `#1f3a2a` / `#3d2020` / `#2a2a28` / `#262624` / `#2a2a28` |
| 助手正文 / 卡内嵌底 / 分段选中项 | `--text-prose` / `--bg-inset` / `--seg-on` | `#3a3852` / `#efeff6` / `#ffffff` | `#d6d6d1` / `#2a2a28` / `#3a3a38` |
| 对话时间线刻度 | `--timeline-tick` | `#d9d9e6`(同 `--border-strong`) | `#3a3a38` |
| 发送键不可用底色 | `--send-disabled` | `#d9d9e6`(同 `--border-strong`) | `#3a3a38` |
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
| Modal | `.overlay .modal` | `<Modal>` | 遮罩 + Esc 关闭;`sm` 确认、`md` 填写或选择、`lg` 看内容 |
| Toast | `.toast` | — | 见 docs 示例(命令式) |
| Tooltip | `.tooltip` | `<Tooltip>` | 悬停或键盘聚焦时提示,读屏可读 |
| Table | `.table-wrap table.data` | `<Table>` | 主色表头 · 斑马纹 · 行 hover |
| Avatar | `.avatar` | `<Avatar> <AvatarGroup>` | 图片 / 文字 · md/lg · 叠层 |
| Pagination | `.pagination` | `<Pagination>` | 省略号折叠 |
| Progress / Skeleton / Empty | — | `<Progress> <Skeleton> <Empty>` | 加载与空态 |
| Textarea | `.textarea` | `<Textarea>` | 多行输入 + 错误态 |
| Slider | `.slider` | `<Slider>` | 范围滑块 |
| Accordion | `.accordion` | `<Accordion>` | 折叠面板,可多开 |
| Drawer | `.drawer` | `<Drawer>` | 侧边抽屉,焦点陷阱 |
| Popover / Menu | `.popover` `.menu` | `<Popover> <Menu>` | 浮层 / 动作菜单 |
| Outline | `.outline` `.outline-rail` `.outline-card` | `<Outline>` | 长文档目录导航（刻度条，悬停展开标题列表） |
| Icon | `.icon` | `<Icon>` | token 尺寸图标集 |
| DataTable | `.datatable` | `<DataTable>` | 排序 + 筛选 + 分页 |
| Tree | `.tree` | `<Tree>` | 层级展开/选中 |
| CommandPalette | `.cmdk` | `<CommandPalette>` | ⌘K 命令面板,筛选+键盘 |
| VirtualList | `.vlist` | `<VirtualList>` | 长列表虚拟滚动(万级) |
| RichEditor | `.editor` | `<RichEditor>` | 富文本编辑器(工具栏) |
| Prose | `.prose` | — | Markdown / 富文本 / 多媒体排版 |
| IconButton | `.icon-btn .icon-btn-*` | `<IconButton>` | 纯图标按钮 · xs/sm/md/lg · ghost / outline / primary · 方 / 圆 · active(aria-pressed) |
| Toolbar / CardActions | `.toolbar .card-actions .card-actions-host` | `<Toolbar>` `<CardActions>` | role="toolbar" 工具条 · 方向键切换焦点 · 卡片顶部悬停 / 聚焦淡入的操作条，底色跟随卡片 |
| ListItem | `.list-item` | `<ListItem>` | 列表行:前后插槽、副文本、悬停操作区、选中 / 禁用,整行可点 |
| SectionLabel | `.section-label` | `<SectionLabel>` | 列表分组标题,计数 + 悬停操作区 |
| StatusDot | `.status-dot .status-dot-*` | `<StatusDot>` | 七种状态 · 实心 / 空心 / 转圈 · sm/md/lg · 光晕 |
| Hint | `.hint .hint-*` | `<Hint>` | 小号说明行,图标 + default / warning / danger / success |
| Chip | `.chip .chip-*` | `<Chip>` | 可点 / 可移除 · tone · selected · sm/md |
| SegmentedControl | `.segmented` | `<SegmentedControl>` | 分段单选,受控 / 非受控 · sm/md · block · iconOnly |

完整 API 见 [`docs/components.md`](docs/components.md);token 与 Figma 同步见 [`docs/design-tokens.md`](docs/design-tokens.md)。所有交互组件均带可见焦点环、键盘操作,Modal/Drawer 有焦点陷阱,动画尊重 `prefers-reduced-motion`。

文字对比度按 WCAG AA 核算(普通文字 4.5:1,按钮边框等 UI 3:1),由 `npm run audit` 自动检查:组件真正用到的 266 组前景/背景(每个主题 38 组),外加变量覆盖和 `tokens.json` 同步。七个主题目前全部达标,包括主按钮和危险按钮上的文字、渐变的最浅一端、浮层上的文字和各状态色文字。

层级规则:页面是一层略深的画布(`--bg`),卡片、表格、输入框是 `--bg-elev`,菜单、弹层、对话框是 `--bg-overlay`。暗色主题里这三层依次变亮,浅色主题里画布比卡片略深。说明、计数、快捷键这类要读的次要文字用 `--muted`;`--subtle` 只留给占位符、禁用态和装饰。

---

## 主题对照

| `data-theme` | 气质 | 主色 | 圆角 | 阴影 |
|--------------|------|------|------|------|
| `light` (Stripe) | 雾面灰紫画布、雾白卡片、深紫黑文字,和品牌紫同色相 | `#5146e5`;按钮用暗一档的 `#463dc7` | 8–16px | 柔和多层 |
| `dark` | 暖灰三层(画布 / 卡片 / 浮层),清晰克制 | `#4c7df5` 纯色 | 6–8px | 几乎无 |
| `pink` | 雾面灰粉画布 + 带粉调的雾白卡片、柔和 | `#e0528c` 玫红,按钮用深一档渐变 | 10–20px | 粉调柔和 |
| `neutral` | 雾面暖灰画布、极简、克制 | 暖炭黑 `#302b27`(按钮、勾选、开关、焦点都用它;运行中状态仍是蓝 `#2f6beb`) | 6–12px | 极轻 |
| `oat` 燕麦 | 米色画布 + 奶白卡片、暖黑文字,长时间看不累 | 可可 `#6b4f3a`(按钮、勾选、开关、焦点都用它) | 8–16px | 暖调极轻 |
| `clay` 陶土 | 和燕麦同一套米色中性色 | `#b04f29` 橙棕 | 8–16px | 暖调极轻 |
| `mint` 薄荷 | 雾面灰绿画布、雾白卡片、深蓝文字,取自机器人 app 图标 | `#4ddfb8` 薄荷;按钮用压低饱和度的 `#3cc7a3`(深蓝字) | 8–16px | 冷调极轻 |

---

_Nimbus DS v1.7 · 单一来源 token + 组件样式库 + React 封装 + 文档 + 示例。_
