import { useState } from "react";
import { Alert, Avatar, Badge, BottomNavigation, Breadcrumbs, Button, Card, Checkbox, Chip, Container, Dialog, DropdownMenu, EmptyState, Field, Grid, IconButton, Input, Link, List, ListItem, Loading, Pagination, Popover, Progress, Select, Skeleton, Stack, Switch, Tabs, Textarea, ThemeProvider, Toast, Tooltip, useMoeTheme, type IllustSlotInput, type IllustSlotPresentation } from "@faryne/moe-ui";

export function DropdownMenuIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <DropdownMenu.Root><DropdownMenu.Trigger asChild><Button>作品操作</Button></DropdownMenu.Trigger><DropdownMenu.Content illustSlot={art}><DropdownMenu.Item>作品詳情</DropdownMenu.Item><DropdownMenu.Item>加入收藏</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Root>
  </div>;
}

export function PopoverIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Popover.Root><Popover.Trigger asChild><Button>作品資訊</Button></Popover.Trigger><Popover.Content illustSlot={art} aria-label="作品資訊"><strong>午後咖啡館</strong><p>故事與角色設定</p></Popover.Content></Popover.Root>
  </div>;
}

export function TooltipIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "1.6rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Tooltip content="已加入收藏" illustSlot={art}><Button>移入查看提示</Button></Tooltip>
  </div>;
}

export function BreadcrumbsIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "1.6rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Breadcrumbs illustSlot={art}><Link href="#works">作品</Link><span>午後咖啡館</span></Breadcrumbs>
  </div>;
}

export function BottomNavigationIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "anchor", target: "active-item", size: "1.8rem", overflow: "visible" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>anchor</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <BottomNavigation defaultValue="works" illustSlot={art}><BottomNavigation.Item value="works" icon="⌂">作品</BottomNavigation.Item><BottomNavigation.Item value="favorites" icon="♡">收藏</BottomNavigation.Item></BottomNavigation>
  </div>;
}

export function LinkIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "1.6rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Link href="#works" illustSlot={art}>前往作品清單</Link>
  </div>;
}

export function PaginationIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "anchor", target: "current-page", size: "1.8rem", overflow: "visible" } : { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>anchor</Button><Button size="sm" onClick={() => setMode("second")}>flow</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Pagination count={8} defaultPage={2} illustSlot={art} />
  </div>;
}

export function AvatarIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "overlay", anchor: "top-right", size: "3.5rem", overflow: "clip", opacity: .8 } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>overlay</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Avatar size={76} alt="咖啡館" illustSlot={art} />
  </div>;
}

export function ChipIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const [selected, setSelected] = useState(false);
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "1.6rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Chip selected={selected} onClick={() => setSelected(!selected)} illustSlot={art}>今日推薦</Chip>
  </div>;
}

export function ContainerIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Container padding="lg" illustSlot={art} style={{ border: "1px solid var(--moe-border)", minHeight: 110 }}><strong>本週推薦作品</strong><p>午後咖啡館、星光書信</p></Container>
  </div>;
}

export function StackIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Stack direction={{ base: "column", sm: "row" }} illustSlot={art}><Button>作品清單</Button><Button>收藏</Button><Button>閱讀紀錄</Button></Stack>
  </div>;
}

export function GridIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Grid columns={2} illustSlot={art}><Grid.Item><Card>午後咖啡館</Card></Grid.Item><Grid.Item illustSlot={{src: "./assets/librarian.webp", presentation: {mode: "background", size: "3rem", opacity: .2}}}><Card variant="flat">星光書信</Card></Grid.Item></Grid>
  </div>;
}

export function ListIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <List divider illustSlot={art}><ListItem>午後咖啡館</ListItem><ListItem illustSlot={{src: "./assets/librarian.webp", presentation: {mode: "overlay", anchor: "right-center", size: "2rem"}}}>星光書信</ListItem></List>
  </div>;
}

export function ButtonIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const [selected, setSelected] = useState(false);
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "1.6rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Button variant="primary" illustSlot={art} onClick={() => setSelected(!selected)}>{selected ? "已收藏" : "加入收藏"}</Button>
  </div>;
}

export function IconButtonIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const [selected, setSelected] = useState(false);
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "icon", size: "1.5rem" } : { mode: "overlay", anchor: "top-right", size: "1.25rem", overflow: "clip", opacity: .8 };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>overlay</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <IconButton icon="♡" aria-label="收藏作品" aria-pressed={selected} onClick={() => setSelected(!selected)} illustSlot={art} />
  </div>;
}

export function CardIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const [selected, setSelected] = useState(false);
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "overlay", anchor: "top-right", size: "3.5rem", overflow: "clip", opacity: .8 } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>overlay</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Card illustSlot={art}><Card.Header>午後咖啡館</Card.Header><Card.Body>作品介紹與評價</Card.Body><Card.Actions><Button onClick={() => setSelected(!selected)}>{selected ? "已收藏" : "收藏"}</Button></Card.Actions></Card>
  </div>;
}

export function TabsIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "overlay", anchor: "top-right", size: "1.25rem", overflow: "clip", opacity: .8 } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>overlay</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Tabs.Root defaultValue="story"><Tabs.List><Tabs.Trigger value="story" illustSlot={art}>劇情</Tabs.Trigger><Tabs.Trigger value="characters">角色</Tabs.Trigger></Tabs.List><Tabs.Content value="story">作品劇情</Tabs.Content><Tabs.Content value="characters">登場人物</Tabs.Content></Tabs.Root>
  </div>;
}

export function DialogIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "stage", anchor: "right-center", size: "35%", overflow: "visible", opacity: 1 } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/curator.webp", presentation, responsive: { base: { mode: "overlay", anchor: "top-right", size: "3rem", opacity: .45 }, sm: presentation } };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>stage</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Dialog.Root><Dialog.Trigger asChild><Button>開啟編輯視窗</Button></Dialog.Trigger><Dialog.Content illustSlot={art}><Dialog.Title>編輯作品</Dialog.Title><Dialog.Description>填寫作品資料</Dialog.Description><Field label="作品名稱"><Input defaultValue="午後咖啡館" /></Field><Dialog.Actions><Dialog.Close asChild><Button>儲存</Button></Dialog.Close></Dialog.Actions></Dialog.Content></Dialog.Root>
  </div>;
}

export function FieldIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Field label="作品名稱" description="請輸入完整標題" illustSlot={art}><Input defaultValue="午後咖啡館" /></Field>
  </div>;
}

export function InputIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "leading", size: "1.5rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Input aria-label="搜尋作品" placeholder="輸入作品名稱" leading="⌕" illustSlot={art} />
  </div>;
}

export function TextareaIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "overlay", anchor: "top-right", size: "3.5rem", overflow: "clip", opacity: .8 } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>overlay</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Textarea aria-label="閱讀心得" defaultValue="今天讀完第一章。" illustSlot={art} />
  </div>;
}

export function SelectIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "1.6rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Select aria-label="作品狀態" defaultValue="reading" options={[{value:"reading", label:"閱讀中"},{value:"done",label:"已讀完"}]} illustSlot={art} contentProps={{illustSlot: {src: "./assets/curator.webp", presentation: {mode:"background", opacity:.12, anchor:"right-center"}}}} />
  </div>;
}

export function CheckboxIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "indicator", size: "1.5rem" } : { mode: "overlay", anchor: "top-right", size: "1.25rem", overflow: "clip", opacity: .8 };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>overlay</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Field label="已收藏" layout="inline"><Checkbox illustSlot={art} defaultChecked /></Field>
  </div>;
}

export function SwitchIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "overlay", anchor: "top-right", size: "1.25rem", overflow: "clip", opacity: .8 } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>overlay</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Field label="公開收藏" layout="inline"><Switch illustSlot={art} defaultChecked /></Field>
  </div>;
}

export function BadgeIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "icon", size: "1.5rem" } : { mode: "background", anchor: "right-center", size: "3rem", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Badge tone="success" icon="✓" illustSlot={art}>已收藏</Badge>
  </div>;
}

export function ProgressIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const [value, setValue] = useState(40);
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "anchor", target: "progress-value", size: "1.8rem", overflow: "visible" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>anchor</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <><input type="range" aria-label="進度" value={value} onChange={event => setValue(Number(event.target.value))} /><Progress value={value} showValue label="下載作品" illustSlot={art} /></>
  </div>;
}

export function SkeletonIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "overlay", anchor: "top-right", size: "3.5rem", overflow: "clip", opacity: .8 } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>overlay</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Skeleton variant="rounded" width="100%" height={100} animation="wave" illustSlot={art} />
  </div>;
}

export function AlertIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "icon", size: "3rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Alert tone="info" title="作品更新" illustSlot={art}>新的章節已上架。</Alert>
  </div>;
}

export function LoadingIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "indicator", size: "3rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Loading label="正在取得作品" illustSlot={art} />
  </div>;
}

export function EmptyStateIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <EmptyState title="尚無收藏" description="查找喜歡的作品" illustSlot={art} actions={<Button>瀏覽作品</Button>} />
  </div>;
}

export function ToastIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const [selected, setSelected] = useState(false);
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "slot", target: "icon", size: "3rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>slot</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <Toast.Provider><Button onClick={() => setSelected(true)}>完成收藏</Button><Toast.Root open={selected} onOpenChange={setSelected} illustSlot={art}><Toast.Title>已加入收藏</Toast.Title><Toast.Description>午後咖啡館</Toast.Description><Toast.Close asChild><Button>關閉</Button></Toast.Close></Toast.Root><Toast.Viewport /></Toast.Provider>
  </div>;
}

function ThemeIllustSlotContent() {
  // 切換 Provider 插圖時，草稿、計數與焦點都應保留，可用來檢查子樹沒有 remount。
  const [count, setCount] = useState(0);
  return <><Card>本週推薦作品</Card><Button onClick={() => setCount(value => value + 1)}>瀏覽作品（{count}）</Button><Input aria-label="收藏備註" placeholder="輸入備註後切換插圖" /></>;
}

export function ThemeIllustSlot() {
  const [mode, setMode] = useState<"first" | "second" | "none">("first");
  const { theme } = useMoeTheme();
  const presentation: IllustSlotPresentation = mode === "first" ? { mode: "flow", layout: "side", anchor: "left-center", size: "4rem" } : { mode: "background", anchor: "right-center", size: "45%", opacity: .22, mask: "fade" };
  const art: IllustSlotInput | null = mode === "none" ? null : { src: "./assets/cafe-character.webp", presentation };
  return <div className="demo-stack">
    <div className="demo-row"><Button size="sm" onClick={() => setMode("first")}>flow</Button><Button size="sm" onClick={() => setMode("second")}>background</Button><Button size="sm" onClick={() => setMode("none")}>移除插圖</Button></div>
    <ThemeProvider theme={theme} illustSlot={art} style={{ minHeight: 120, padding: "1rem" }}><ThemeIllustSlotContent /></ThemeProvider>
  </div>;
}

export function IllustSlotComposition() {
  const [shown, setShown] = useState(true);
  const art: IllustSlotInput = [
    { src: "./assets/librarian.webp", presentation: { mode: "background", anchor: "right-center", size: "45%", opacity: .15, mask: "fade" } },
    { src: "./assets/cafe-character.webp", presentation: { mode: "overlay", anchor: "top-left", size: "4rem", reserveSpace: true, overflow: "visible", offset: { y: -8 } }, responsive: { base: null, sm: { mode: "overlay", anchor: "top-left", size: "4rem", reserveSpace: true, overflow: "visible" } } },
    { src: "./assets/curator.webp", presentation: { mode: "flow", layout: "side", anchor: "right-center", size: "5rem" } },
  ];
  return <div className="demo-stack"><Button onClick={() => setShown(!shown)}>切換多圖層</Button><Card illustSlot={shown ? art : null}><Card.Header>作品介紹</Card.Header><Card.Body><Input aria-label="作品名稱" defaultValue="午後咖啡館" /></Card.Body></Card></div>;
}

export function IllustSlotGallery() {
  const presets: { label: string; presentation: IllustSlotPresentation }[] = [
    { label: '行內圖像', presentation: { mode: 'flow', layout: 'inline', anchor: 'left-center', size: '3rem' } },
    { label: '左側立繪', presentation: { mode: 'flow', layout: 'side', anchor: 'left-center', size: '6rem' } },
    { label: '右側立繪', presentation: { mode: 'flow', layout: 'side', anchor: 'right-center', size: '6rem' } },
    { label: '上方排列', presentation: { mode: 'flow', layout: 'stack', anchor: 'top-center', size: '5rem' } },
    { label: '下方排列', presentation: { mode: 'flow', layout: 'stack', anchor: 'bottom-center', size: '5rem' } },
    { label: '橫幅裁切', presentation: { mode: 'flow', layout: 'banner', anchor: 'top-center', size: '6rem', fit: 'cover', focalPoint: '50% 24%' } },
    { label: '浮水印', presentation: { mode: 'background', anchor: 'right-center', size: '8rem', opacity: .18 } },
    { label: '滿版背景', presentation: { mode: 'background', fit: 'cover', opacity: .42, scrim: .55 } },
    { label: '側邊漸隱', presentation: { mode: 'background', anchor: 'right-center', size: '60%', opacity: .4, mask: 'fade' } },
    { label: '角色輪廓', presentation: { mode: 'background', anchor: 'right-center', size: '8rem', opacity: .18, mask: 'silhouette' } },
    { label: '平鋪圖案', presentation: { mode: 'background', repeat: 'repeat', size: '3rem', opacity: .12 } },
    { label: '角落徽飾', presentation: { mode: 'overlay', anchor: 'top-right', size: '3rem' } },
    { label: '框內探出', presentation: { mode: 'overlay', anchor: 'bottom-right', size: '6rem', visibleRatio: .55, overflow: 'clip' } },
    { label: '跨框立繪', presentation: { mode: 'overlay', anchor: 'right-center', size: '6rem', offset: { x: 24 }, overflow: 'visible', reserveSpace: true } },
    { label: '上緣倒掛', presentation: { mode: 'overlay', anchor: 'top-center', size: '5rem', rotation: 180, visibleRatio: .7, overflow: 'visible' } },
    { label: '下緣依附', presentation: { mode: 'overlay', anchor: 'bottom-right', size: '4rem', offset: { y: 12 }, overflow: 'visible' } },
    { label: '舞台式面板', presentation: { mode: 'stage', anchor: 'right-center', size: '7rem', overflow: 'visible' } },
  ];
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const art: IllustSlotInput = { src: './assets/curator.webp', presentation: presets[index].presentation };
  return <div className="demo-stack">
    <label>呈現配置 <select aria-label="呈現配置" value={index} onChange={event => setIndex(Number(event.target.value))}>
      {presets.map((preset, i) => <option key={preset.label} value={i}>{preset.label}</option>)}
    </select></label>
    <div style={{ padding: '1.5rem', background: 'var(--moe-tint)', borderRadius: '1rem' }}>
      <Card illustSlot={art} style={{ minHeight: 150, gap: '.5rem' }}>
        <Card.Header><strong>星光書信</strong></Card.Header>
        <Card.Body>觀星館的推薦作品。</Card.Body>
        <Card.Actions><Button onClick={() => setLiked(!liked)}>{liked ? '已收藏' : '加入收藏'}</Button></Card.Actions>
      </Card>
    </div>
    <pre style={{ whiteSpace: 'pre-wrap', fontSize: '.8rem' }}>{JSON.stringify(art, null, 2)}</pre>
  </div>;
}
