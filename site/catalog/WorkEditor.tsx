import { useRef, useState, type FormEvent } from 'react';
import { customizeValidator } from '@rjsf/validator-ajv8';
import type { RJSFValidationError } from '@rjsf/utils';
import { Alert, Button, Dialog, Field, Input, Select, useMoeTheme, type IllustSlotInput, type IllustSlotOverride, type Theme } from '@faryne/moe-ui';
import { genres, schema, statuses, uiSchema, type Work, type WorkFields } from './model';
import type { RequestResult } from './useCatalogCollection';

const statusOptions = Object.entries(statuses).map(([value, label]) => ({ value, label }));
const genreOptions = Object.entries(genres).map(([value, label]) => ({ value, label }));
const illustSlotSideOptions = [
  { value: 'default', label: '跟隨主題' }, { value: 'left', label: '左側' }, { value: 'right', label: '右側' },
];
const validator = customizeValidator<WorkFields>();

function translateErrors(errors: RJSFValidationError[]) {
  return errors.map(error => {
    if (error.property !== '.title') return error;
    const message = error.name === 'maxLength' ? '作品名稱最多 100 個字。' : '請輸入作品名稱。';
    return { ...error, message, stack: message };
  });
}

interface WorkEditorProps {
  work: Work;
  themes: Theme[];
  pending: boolean;
  onThemeChange: (value: string) => void;
  onSave: (work: Work) => Promise<RequestResult>;
  onClose: () => void;
  restoreFocus: () => void;
}

export function WorkEditor({ work, themes, pending, onThemeChange, onSave, onClose, restoreFocus }: WorkEditorProps) {
  const { theme } = useMoeTheme();
  const [draft, setDraft] = useState<WorkFields>({ title: work.title, status: work.status, genre: work.genre });
  const [portrait, setPortrait] = useState('default');
  const [illustSlotSide, setIllustSlotSide] = useState<'left' | 'right' | 'default'>('default');
  const [titleError, setTitleError] = useState<string>();
  const [formError, setFormError] = useState('');
  const [saveFailed, setSaveFailed] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const selectedIllustSlot = portrait === 'default' ? theme.components?.dialog?.illustSlot : portrait === 'none' ? null
    : themes.find(option => option.id === portrait)?.components?.dialog?.illustSlot;
  const firstLayer = (value?: IllustSlotInput | null): IllustSlotOverride | undefined =>
    value && 'src' in value ? value : Array.isArray(value) ? value[0] : undefined;
  const image = firstLayer(selectedIllustSlot);
  const illustSlot = selectedIllustSlot === null ? null : illustSlotSide === 'default' ? selectedIllustSlot :
    image && { ...image, presentation: { mode: 'flow' as const, layout: 'side' as const, anchor: illustSlotSide === 'left' ? 'left-center' as const : 'right-center' as const } };
  const portraitOptions = themes.filter((option, index) => {
    const image = firstLayer(option.components?.dialog?.illustSlot);
    return image?.src && themes.findIndex(other => firstLayer(other.components?.dialog?.illustSlot)?.src === image.src) === index;
  });

  function updateDraft<Key extends keyof WorkFields>(key: Key, value: WorkFields[Key]) {
    setDraft(current => ({ ...current, [key]: value }));
    if (key === 'title') setTitleError(undefined);
    setFormError('');
    setSaveFailed(false);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = { ...draft, title: draft.title.trim() };
    const { errors } = validator.validateFormData(fields, schema, undefined, translateErrors, uiSchema);
    if (errors.length) {
      const error = errors.find(item => item.property === '.title');
      setTitleError(error?.message);
      setFormError('請依照欄位提示修正作品資料。');
      setSaveFailed(false);
      if (error) titleRef.current?.focus();
      return;
    }
    setFormError('');
    const result = await onSave({ ...work, ...fields });
    if (result === 'failure') { setFormError('模擬儲存失敗。已保留輸入內容，可以重新儲存。'); setSaveFailed(true); }
  }

  return <Dialog.Root open onOpenChange={open => { if (!open && !pending) onClose(); }}>
    <Dialog.Content illustSlot={illustSlot} closeLabel="關閉視窗" showClose={!pending}
      onEscapeKeyDown={event => { if (pending) event.preventDefault(); }}
      onPointerDownOutside={event => { if (pending) event.preventDefault(); }}
      onCloseAutoFocus={event => { event.preventDefault(); restoreFocus(); }}>
      <Dialog.Title>{work.title ? '編輯作品' : '新增作品'}</Dialog.Title>
      <Dialog.Description visuallyHidden>修改作品資料，並預覽角色和主題的搭配。</Dialog.Description>
      <div className="dialog-options">
        <Field label="角色立繪">
          <Select size="sm" value={portrait} onValueChange={setPortrait} options={[
            { value: 'default', label: '跟隨主題' }, { value: 'none', label: '不顯示' },
            ...portraitOptions.map(option => ({ value: option.id, label: firstLayer(option.components?.dialog?.illustSlot)?.label ?? option.label })),
          ]} />
        </Field>
        <Field label="立繪位置">
          <Select size="sm" value={illustSlotSide} onValueChange={value => setIllustSlotSide(value as 'left' | 'right' | 'default')} options={illustSlotSideOptions} />
        </Field>
        <Field label="預覽主題">
          <Select size="sm" value={theme.id} onValueChange={onThemeChange} options={themes.map(option => ({ value: option.id, label: option.label }))} />
        </Field>
      </div>
      {formError && <Alert tone="danger" title={saveFailed ? '儲存失敗' : '欄位驗證錯誤'} announce="assertive">{formError}</Alert>}
      <form className="catalog-form" noValidate onSubmit={save} aria-busy={pending}>
        <Field label="作品名稱" required error={titleError} disabled={pending}>
          <Input ref={titleRef} autoFocus name="title" value={draft.title} onChange={event => updateDraft('title', event.target.value)} />
        </Field>
        <Field label="遊玩狀態" required disabled={pending}>
          <Select name="status" options={statusOptions} value={draft.status} onValueChange={value => updateDraft('status', value as WorkFields['status'])} />
        </Field>
        <Field label="類型" required disabled={pending}>
          <Select name="genre" options={genreOptions} value={draft.genre} onValueChange={value => updateDraft('genre', value as WorkFields['genre'])} />
        </Field>
        <Dialog.Actions className="dialog-actions">
          <Dialog.Close asChild><Button disabled={pending}>取消</Button></Dialog.Close>
          <Button variant="primary" type="submit" loading={pending}>{pending ? '儲存中' : saveFailed ? '重試儲存' : '儲存'}</Button>
        </Dialog.Actions>
      </form>
    </Dialog.Content>
  </Dialog.Root>;
}

interface DeleteWorkDialogProps {
  work: Work;
  pending: boolean;
  onDelete: () => Promise<RequestResult>;
  onClose: () => void;
  restoreFocus: () => void;
}

export function DeleteWorkDialog({ work, pending, onDelete, onClose, restoreFocus }: DeleteWorkDialogProps) {
  const [failed, setFailed] = useState(false);
  async function remove() {
    if (pending) return;
    setFailed(false);
    const result = await onDelete();
    if (result === 'failure') setFailed(true);
  }
  return <Dialog.Root open onOpenChange={open => { if (!open && !pending) onClose(); }}>
    <Dialog.Content illustSlot={null} presentation="standard" showClose={!pending} closeLabel="關閉視窗"
      onEscapeKeyDown={event => { if (pending) event.preventDefault(); }}
      onPointerDownOutside={event => { if (pending) event.preventDefault(); }}
      onCloseAutoFocus={event => { event.preventDefault(); restoreFocus(); }}>
      <Dialog.Title>刪除作品？</Dialog.Title>
      <Dialog.Description>確定將「{work.title}」從示範作品清單移除？</Dialog.Description>
      {failed && <Alert tone="danger" title="刪除失敗" announce="assertive">作品仍保留於清單，可重新嘗試刪除。</Alert>}
      <Dialog.Actions>
        <Dialog.Close asChild><Button disabled={pending} autoFocus>取消</Button></Dialog.Close>
        <Button variant="destructive" loading={pending} onClick={remove}>{pending ? '刪除中' : failed ? '重試刪除' : '確定刪除'}</Button>
      </Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>;
}
