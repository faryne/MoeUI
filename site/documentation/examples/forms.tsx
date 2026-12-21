import { useState } from 'react';
import { Field, Input, Textarea, Select, Checkbox, Switch } from '@faryne/moe-ui';

export function FieldBasic() {
  return <Field label="作品名稱" required description="請輸入遊戲的原文名稱。">
    <Input placeholder="午後咖啡館" />
  </Field>;
}

export function FieldError() {
  return <Field label="評分" error="評分必須在 0 到 10 之間。">
    <Input type="number" defaultValue={12} min={0} max={10} />
  </Field>;
}

export function FieldInline() {
  return <div className="demo-stack">
    <Field layout="inline" label="公開收藏"><Switch defaultChecked /></Field>
    <Field disabled label="作品編號"><Input defaultValue="VN-021" /></Field>
  </div>;
}

export function InputBasic() {
  return <Field label="作品搜尋"><Input leading="⌕" placeholder="搜尋作品" /></Field>;
}

export function InputSizes() {
  return <div className="demo-stack">
    <Input size="sm" aria-label="小尺寸" placeholder="Small" />
    <Input size="md" aria-label="中尺寸" placeholder="Medium" />
    <Input size="lg" aria-label="大尺寸" placeholder="Large" trailing="✦" />
  </div>;
}

export function InputControlled() {
  const [value, setValue] = useState('');
  return <Field label="作品名稱" description={`${value.length} / 20`} error={value.length > 20 ? '名稱太長了。' : undefined}>
    <Input value={value} onChange={event => setValue(event.target.value)} placeholder="輸入名稱" />
  </Field>;
}

export function TextareaBasic() {
  return <Field label="遊玩心得"><Textarea rows={4} placeholder="記下今天的劇情進度…" /></Field>;
}

export function TextareaStates() {
  return <div className="demo-stack">
    <Textarea aria-label="唯讀心得" readOnly defaultValue="這是一段已封存的心得。" rows={2} />
    <Textarea aria-label="停用心得" disabled defaultValue="尚未解鎖心得編輯。" rows={2} />
  </div>;
}

export function TextareaControlled() {
  const [value, setValue] = useState('');
  return <Field label="短評" description={`${value.length} / 100 字`}>
    <Textarea value={value} onChange={event => setValue(event.target.value)} maxLength={100} rows={3} />
  </Field>;
}

export function SelectBasic() {
  return <Field label="遊玩狀態">
    <Select placeholder="選擇狀態" options={[
      { value: 'new', label: '未開始' }, { value: 'playing', label: '遊玩中' }, { value: 'done', label: '已完成' },
    ]} />
  </Field>;
}

export function SelectControlled() {
  const [value, setValue] = useState('ja');
  return <Field label="語言" description={`目前語言代碼為 ${value}`}>
    <Select value={value} onValueChange={setValue} options={[
      { value: 'ja', label: '日本語' }, { value: 'zh', label: '繁體中文' }, { value: 'en', label: 'English', disabled: true },
    ]} />
  </Field>;
}

export function SelectCompound() {
  return <Field label="作品分類">
    <Select.Root defaultValue="romance">
      <Select.Trigger indicator="✧" />
      <Select.Content>
        <Select.Group><Select.Label>類型</Select.Label>
          <Select.Item value="romance" leading="♥">戀愛</Select.Item>
          <Select.Item value="mystery" leading="◇">懸疑</Select.Item>
        </Select.Group><Select.Separator />
        <Select.Item value="other">其他</Select.Item>
      </Select.Content>
    </Select.Root>
  </Field>;
}

export function CheckboxBasic() {
  return <div className="demo-stack">
    <Field label="收藏作品" layout="inline"><Checkbox defaultChecked /></Field>
    <Field label="顯示已完成作品" layout="inline"><Checkbox /></Field>
    <Field label="僅顯示已購買作品" layout="inline" disabled><Checkbox defaultChecked /></Field>
  </div>;
}

export function CheckboxMixed() {
  const [checked, setChecked] = useState<boolean | 'indeterminate'>('indeterminate');
  return <Field layout="inline" label="全選作品" description={`狀態 ${checked}`}>
    <Checkbox checked={checked} onCheckedChange={setChecked} />
  </Field>;
}

export function CheckboxIndicators() {
  return <div className="demo-row">
    <Checkbox aria-label="收藏" defaultChecked checkedIndicator="♥" size="lg" />
    <Checkbox aria-label="部分收藏" defaultChecked="indeterminate" indeterminateIndicator="✧" size="lg" />
    <Checkbox aria-label="需要確認" invalid />
  </div>;
}

export function SwitchBasic() {
  return <div className="demo-stack">
    <Field layout="inline" label="自動更新"><Switch defaultChecked /></Field>
    <Field layout="inline" label="隱藏劇透"><Switch /></Field>
  </div>;
}

export function SwitchControlled() {
  const [value, setValue] = useState(false);
  return <Field label="夜間模式" layout="inline" description={value ? '已開啟' : '已關閉'}>
    <Switch checked={value} onCheckedChange={setValue} thumb={value ? '☾' : '☀'} />
  </Field>;
}

export function SwitchSizes() {
  return <div className="demo-row">
    <Switch aria-label="小尺寸" size="sm" defaultChecked />
    <Switch aria-label="中尺寸" size="md" defaultChecked />
    <Switch aria-label="大尺寸" size="lg" defaultChecked />
    <Switch aria-label="停用" disabled defaultChecked />
  </div>;
}
