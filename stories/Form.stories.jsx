import { Input, Textarea, Select, Combobox, DatePicker, Slider, Checkbox, Radio, Switch } from "../react/index.js";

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
    </div>
  ),
};
