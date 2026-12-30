import { Input, Textarea, Select, Combobox, DatePicker, Slider, Checkbox, Radio, RadioGroup, Switch, Icon } from "../react/index.js";

export default { title: "Inputs/Form", tags: ["autodocs"] };

const TEAMS = ["工程团队", "设计团队", "产品团队", "市场团队", "运营团队"];
const CITIES = ["北京", "上海", "广州", "深圳", "杭州", "成都", "武汉", "西安"];

export const TextFields = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 320 }}>
      <Input label="邮箱" required placeholder="you@company.com" hint="用于登录和通知" />
      <Input label="密码" required type="password" defaultValue="123" error="至少 8 位，含字母和数字" />
      <Textarea label="备注" placeholder="写点什么…" hint="支持多行" />
    </div>
  ),
};

export const SmallInput = {
  render: () => (
    <div style={{ maxWidth: 240 }}>
      <Input size="sm" placeholder="搜索…" aria-label="搜索" />
    </div>
  ),
};

export const Pickers = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 320 }}>
      <div><div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, color: "var(--text-strong)" }}>Select</div>
        <Select options={TEAMS} defaultValue="产品团队" /></div>
      <div><div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, color: "var(--text-strong)" }}>Combobox（可搜索）</div>
        <Combobox options={CITIES} placeholder="搜索城市…" /></div>
      <div><div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, color: "var(--text-strong)" }}>DatePicker</div>
        <DatePicker placeholder="选择日期" /></div>
    </div>
  ),
};

export const Controls = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 320 }}>
      <Slider label="音量" defaultValue={60} />
      <div style={{ display: "flex", gap: 20 }}>
        <Checkbox label="产品更新" defaultChecked />
        <Radio name="p" label="月付" defaultChecked />
        <Radio name="p" label="年付" />
      </div>
      <Switch label="双重验证" defaultChecked />
      <Switch label="双重验证（不可改）" checked disabled />
    </div>
  ),
};

export const CheckVariants = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <Radio name="bv" variant="button" label="月付" defaultChecked />
        <Radio name="bv" variant="button" label="年付" />
        <Checkbox variant="button" label="自动续费" />
      </div>
      <Radio name="cv" variant="card" label="标准版" description="适合小团队，最多 10 人" defaultChecked />
      <Checkbox variant="card" label="接收周报" description="每周一早上发送到邮箱" />
    </div>
  ),
};

export const RadioGroups = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 520 }}>
      <RadioGroup aria-label="计费周期" options={["月付", "年付"]} defaultValue="月付" />
      <RadioGroup aria-label="视图" variant="button" options={["列表", "看板", "日历"]} defaultValue="看板" />
      <RadioGroup aria-label="套餐" variant="card" defaultValue="pro" options={[
        { value: "free", label: "免费版", description: "个人使用" },
        { value: "pro", label: "专业版", description: "小团队协作" },
        { value: "ent", label: "企业版", description: "联系销售", disabled: true },
      ]} />
    </div>
  ),
};

export const SelectVariants = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 320 }}>
      <Select defaultValue="team" options={[
        { value: "me", label: "仅自己", icon: <Icon name="info" />, description: "只有你能看到" },
        { value: "team", label: "团队", icon: <Icon name="menu" />, description: "团队成员可见" },
        { value: "public", label: "公开", icon: <Icon name="external" />, description: "需要管理员开通", disabled: true },
      ]} />
      <Select size="sm" options={TEAMS} defaultValue="设计团队" />
    </div>
  ),
};
