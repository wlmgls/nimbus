import { useState, useRef } from "react";
import { Button, Input, Modal, Drawer, Popover, Menu, Alert, Tooltip, Icon, Spinner, Outline } from "../react/index.js";

export default { title: "Overlays/Feedback", tags: ["autodocs"] };

export const Modals = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>打开弹窗</Button>
        <Modal open={open} size="sm" onClose={() => setOpen(false)} title="删除项目？"
          footer={<><Button variant="secondary" onClick={() => setOpen(false)}>取消</Button><Button variant="danger" onClick={() => setOpen(false)}>确认删除</Button></>}>
          此操作不可撤销。项目及其全部数据将被永久删除。
        </Modal>
      </>
    );
  },
};

// sm 确认一件事,md 填写或选择,lg 看内容。
export const ModalSizes = {
  render: () => {
    const [size, setSize] = useState(null);
    const close = () => setSize(null);
    const footer = (label, variant) => (
      <><Button variant="secondary" onClick={close}>取消</Button><Button variant={variant} onClick={close}>{label}</Button></>
    );
    return (
      <>
        <div style={{ display: "flex", gap: 12 }}>
          <Button variant="secondary" onClick={() => setSize("sm")}>sm 确认</Button>
          <Button variant="secondary" onClick={() => setSize("md")}>md 填写</Button>
          <Button variant="secondary" onClick={() => setSize("lg")}>lg 看内容</Button>
        </div>
        <Modal open={size === "sm"} size="sm" onClose={close} title="退出登录？" footer={footer("退出", "primary")}>
          <p>退出后要重新输入密码。</p>
        </Modal>
        <Modal open={size === "md"} onClose={close} title="邀请成员" description="对方用邀请码设好密码就能登录。" footer={footer("邀请", "primary")}>
          <Input label="姓名" />
          <Input label="登录名" hint="字母、数字和短横线" />
        </Modal>
        <Modal open={size === "lg"} size="lg" onClose={close} title="更新说明" footer={<Button onClick={close}>知道了</Button>}>
          {Array.from({ length: 6 }, (_, i) => <p key={i}>内容多、主要是看的弹窗用这一档。高过窗口时随遮罩一起滚动。</p>)}
        </Modal>
      </>
    );
  },
};

export const Drawers = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>打开抽屉</Button>
        <Drawer open={open} onClose={() => setOpen(false)} title="筛选条件"
          footer={<Button onClick={() => setOpen(false)}>应用</Button>}>
          抽屉内容 —— 焦点会被限制在此，关闭后归位。
        </Drawer>
      </>
    );
  },
};

export const PopoverAndMenu = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <Popover trigger={<Button variant="secondary">Popover</Button>}>
        <div style={{ fontWeight: 600, color: "var(--text-strong)", marginBottom: 6 }}>提示</div>
        浮层内容，点击外部或 Esc 关闭。
      </Popover>
      <Menu trigger={<Button variant="secondary">操作菜单 ▾</Button>} items={[
        { label: "编辑", onSelect: () => {} },
        { label: "复制", onSelect: () => {} },
        { separator: true },
        { label: "删除", danger: true, onSelect: () => {} },
      ]} />
      <Tooltip content="这是一条 Tooltip"><Button variant="ghost">悬停看提示</Button></Tooltip>
    </div>
  ),
};

export const Alerts = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <Alert tone="info" title="提示">新版本组件库已发布。</Alert>
      <Alert tone="success" title="成功">配置已保存并同步。</Alert>
      <Alert tone="warning" title="注意">额度已使用 85%。</Alert>
      <Alert tone="danger" title="错误">无法连接数据库。</Alert>
    </div>
  ),
};

export const AlertVariants = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <Alert tone="info" size="sm">紧凑提示：单行、小字号。</Alert>
      <Alert tone="warning" size="sm" icon={false}>不带图标的紧凑提示。</Alert>
      <Alert tone="success" icon={<svg viewBox="0 0 16 16"><path d="M3 8l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>} title="自定义图标">图标节点替换默认字符。</Alert>
      <Alert tone="danger" size="sm" action={<Button size="sm" variant="secondary">重试</Button>}>同步失败。</Alert>
    </div>
  ),
};

export const AlertPills = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
      <Alert shape="pill" elevated tone="neutral" icon={<Spinner size="xs" />}>正在连接…</Alert>
      <Alert shape="pill" elevated tone="info" action={<Button size="sm" variant="ghost">重试</Button>}>暂时取不到最新数据</Alert>
      <Alert shape="pill" elevated tone="success">已重新连接</Alert>
      <Alert shape="pill" elevated tone="warning" icon={<Spinner size="xs" />}>连接已断开，正在重连…</Alert>
      <Alert shape="pill" elevated tone="danger" action={<Button size="sm" variant="ghost">重试</Button>}>和服务端的连接出错了</Alert>
      <Alert shape="pill" elevated tone="warning" style={{ maxWidth: "22rem" }}>账户余额不足，正在运行的任务会在当前步骤结束后暂停，请联系管理员充值</Alert>
    </div>
  ),
};

export const MenuVariants = {
  render: () => (
    <div style={{ display: "flex", gap: 16, justifyContent: "space-between", maxWidth: 520 }}>
      <Menu trigger={<Button variant="secondary">带图标 ▾</Button>} items={[
        { label: "新建", icon: <Icon name="plus" />, onSelect: () => {} },
        { label: "搜索", icon: <Icon name="search" />, onSelect: () => {} },
        { label: "列表视图", icon: <Icon name="menu" />, selected: true, onSelect: () => {} },
        { separator: true },
        { label: "删除", icon: <Icon name="close" />, danger: true, onSelect: () => {} },
      ]} />
      <Menu align="end" trigger={<Button variant="secondary">右对齐 ▾</Button>} items={[
        { label: "在新窗口打开", icon: <Icon name="external" />, onSelect: () => {} },
        { label: "不可用", disabled: true },
        { separator: true },
        { label: "移除", danger: true, onSelect: () => {} },
      ]} />
    </div>
  ),
};

export const ContextMenu = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [point, setPoint] = useState({ x: 0, y: 0 });
    return (
      <div
        onContextMenu={(e) => { e.preventDefault(); setPoint({ x: e.clientX, y: e.clientY }); setOpen(true); }}
        style={{ display: "grid", placeItems: "center", height: 200, border: "1px dashed var(--border)", borderRadius: "var(--radius-lg)", color: "var(--muted)" }}>
        在此区域右键
        <Menu open={open} onOpenChange={setOpen} anchorPoint={point} items={[
          { label: "复制", onSelect: () => {} },
          { label: "粘贴", onSelect: () => {} },
          { separator: true },
          { label: "删除", danger: true, onSelect: () => {} },
        ]} />
      </div>
    );
  },
};

const OUTLINE_ITEMS = [
  { id: "o0", text: "Agent 记忆系统设计", level: 1 },
  ...["背景", "业界怎么做", "记忆是什么，不是什么", "分层和作用域", "写入：谁写、什么时候写、怎么写", "检索和按需加载", "整理、合并和遗忘", "冲突和优先级", "安全：防记忆污染和提示注入", "多 agent 怎么共享", "怎么评测", "分阶段路线", "风险和待定问题"]
    .flatMap((t, i) => [{ id: `s${i}`, text: t, level: 2 }, ...(i % 3 === 2 ? [{ id: `s${i}a`, text: `${t} · 细节`, level: 3 }] : [])]),
];

function OutlineDemo() {
  const [active, setActive] = useState("s7");
  const scroller = useRef(null);
  const go = (id) => { const el = scroller.current?.querySelector(`[data-h="${id}"]`); if (el) scroller.current.scrollTo({ top: el.offsetTop - scroller.current.offsetTop - 8, behavior: "smooth" }); setActive(id); };
  return (
    <div style={{ width: 400, height: 420, overflow: "hidden", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", background: "var(--bg-elev)" }}>
      <div ref={scroller} style={{ height: "100%", overflow: "auto", display: "flex", gap: 12, padding: "16px 16px 16px 8px" }}>
        <Outline sticky items={OUTLINE_ITEMS} activeId={active} onSelect={go} label="目录" style={{ "--outline-max-h": "388px" }} />
        <div className="prose" style={{ flex: 1, minWidth: 0 }}>
          {OUTLINE_ITEMS.map((h) => { const T = `h${Math.min(h.level + 1, 4)}`; return <div key={h.id}><T data-h={h.id}>{h.text}</T><p>所有写入都经过同一个入口，原始日志是整理和回放的依据。</p></div>; })}
        </div>
      </div>
    </div>
  );
}

export const OutlineRail = { render: () => <OutlineDemo /> };
