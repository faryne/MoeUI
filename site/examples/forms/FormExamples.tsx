import { useState, type FormEvent } from 'react';
import { Button, Card, Checkbox, Field, Input, Select, Switch, Textarea } from '@faryne/moe-ui';
import './forms.css';

const tags = [
  { id: 'story', label: '劇情' }, { id: 'music', label: '音樂' }, { id: 'art', label: '美術' },
];

export function FormExamples() {
  const [selection, setSelection] = useState(['story']);
  const [result, setResult] = useState<string>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setResult(JSON.stringify({ ...Object.fromEntries(data), tags: data.getAll('tags') }, null, 2));
  }

  return (
    <main className="catalog form-examples" aria-labelledby="form-examples-title">
      <header className="catalog-heading"><h1 id="form-examples-title">表單元件</h1></header>
      <div className="form-examples-grid">
        <Card>
          <Card.Header><h2>作品編輯</h2></Card.Header>
          <Card.Body>
            <form className="form-example-fields" onSubmit={submit} onReset={() => { setSelection(['story']); setResult(undefined); }}>
              <Field label="作品名稱" required description="填寫作品的顯示名稱。">
                <Input name="title" defaultValue="星光書店" placeholder="輸入名稱" />
              </Field>
              <Field label="遊玩筆記" description="可填寫多行文字。">
                <Textarea name="notes" rows={4} placeholder="寫下遊玩心得" defaultValue="收藏於星空書架。" />
              </Field>
              <Field label="作品類型" required>
                <Select.Root name="genre" defaultValue="fantasy">
                  <Select.Trigger placeholder="選擇類型" />
                  <Select.Content>
                    <Select.Group>
                      <Select.Label>日常系</Select.Label>
                      <Select.Item value="daily">日常</Select.Item>
                      <Select.Item value="romance">戀愛</Select.Item>
                    </Select.Group>
                    <Select.Separator />
                    <Select.Group>
                      <Select.Label>幻想系</Select.Label>
                      <Select.Item value="fantasy">奇幻</Select.Item>
                      <Select.Item value="scifi">科幻</Select.Item>
                      <Select.Item value="locked" disabled>尚未開放</Select.Item>
                    </Select.Group>
                  </Select.Content>
                </Select.Root>
              </Field>
              <div className="form-example-checks">
                <Field layout="inline" label="加入收藏"><Checkbox name="favorite" defaultChecked /></Field>
                <Field layout="inline" label="公開作品"><Switch name="public" defaultChecked /></Field>
              </div>
              <fieldset className="form-example-tags">
                <legend>評價標籤</legend>
                <Field layout="inline" label="全部標籤">
                  <Checkbox checked={selection.length === tags.length ? true : selection.length ? 'indeterminate' : false}
                    onCheckedChange={(checked) => setSelection(checked === true ? tags.map((tag) => tag.id) : [])} />
                </Field>
                {tags.map((tag) => <Field key={tag.id} layout="inline" label={tag.label}>
                  <Checkbox name="tags" value={tag.id} checked={selection.includes(tag.id)}
                    onCheckedChange={(checked) => setSelection((current) => checked === true
                      ? Array.from(new Set([...current, tag.id])) : current.filter((id) => id !== tag.id))} />
                </Field>)}
              </fieldset>
              <Card.Actions><Button type="reset">重設</Button><Button type="submit" variant="primary">提交作品資料</Button></Card.Actions>
            </form>
            {result && <section className="form-example-result" aria-label="已提交的表單資料"><h3>提交結果</h3><pre role="status">{result}</pre></section>}
          </Card.Body>
        </Card>
        <Card>
          <Card.Header><h2>欄位狀態</h2></Card.Header>
          <Card.Body className="form-example-fields">
            <Field label="作品搜尋"><Input leading="⌕" placeholder="搜尋" type="search" /></Field>
            <Field label="唯讀欄位"><Input readOnly defaultValue="galgame-001" /></Field>
            <Field label="停用欄位" disabled><Input defaultValue="資料暫時鎖定" /></Field>
            <Field label="作品網址" error="請輸入有效的 URL。"><Input type="url" defaultValue="invalid-url" /></Field>
            <Field label="長文字錯誤" error="內容超過允許的長度。"><Textarea defaultValue="這段筆記需要再精簡一些。" /></Field>
            <Field label="尚未選擇" error="請選擇遊玩狀態。"><Select placeholder="選擇狀態" options={[{ value: 'playing', label: '遊玩中' }, { value: 'done', label: '已完成' }]} /></Field>
            <Field label="停用選單" disabled><Select defaultValue="locked" options={[{ value: 'locked', label: '已鎖定' }]} /></Field>
            <Field layout="inline" label="停用 Checkbox" disabled><Checkbox defaultChecked /></Field>
            <Field layout="inline" label="停用 Switch" disabled><Switch /></Field>
            <div className="form-example-checks">
              <Field layout="inline" label="小尺寸"><Checkbox size="sm" defaultChecked /></Field>
              <Field layout="inline" label="大尺寸"><Switch size="lg" defaultChecked /></Field>
            </div>
          </Card.Body>
        </Card>
      </div>
    </main>
  );
}
