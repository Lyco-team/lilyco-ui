import { useRef, useState } from "react";
import { BookOpen, Images, Music2, Search, UserRound } from "lucide-react";
import {
  MojiButton,
  MojiChip,
  MojiList,
  MojiRow,
  MojiSearch,
  MojiSection,
  MojiShell,
  MojiTopbar,
} from "../moji";
import { usePreferences } from "../preferences";
import "../moji/moji.css";

const apps = [
  { icon: BookOpen, title: "墨页漫画", desc: "十万册漫画在线阅读与书架同步", meta: "moji" },
  { icon: Music2, title: "Lyco Music", desc: "无损音质、歌单导入与收藏同步", meta: "music" },
  { icon: Images, title: "抠图作品库", desc: "AI 去背、透明素材导出与作品画廊", meta: "cutout" },
  { icon: UserRound, title: "账号中心", desc: "一个账号登录全部子站", meta: "account" },
];

/** ?guide=moji-kit — live demo of the Moji content primitives. */
export function MojiKit() {
  const { mode } = usePreferences();
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const shown = apps.filter((a) =>
    [a.title, a.desc].some((s) => s.toLowerCase().includes(term)),
  );
  return (
    <MojiShell mode={mode}>
      <MojiTopbar
        brand={<a href="./">Lilyco UI</a>}
        actions={
          <>
            <MojiChip href="?guide=moji">设计规范</MojiChip>
            <MojiChip active>Moji Kit</MojiChip>
          </>
        }
      />
      <div style={{ paddingTop: 48, display: "grid", gap: 12 }}>
        <h1 className="moji-title moji-enter">内容型组件</h1>
        <p className="moji-lead">
          MojiShell · MojiTopbar · MojiSearch · MojiSection · MojiList · MojiRow ·
          MojiButton · MojiChip。纯 CSS，无需 Tailwind。
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
          <MojiButton href="#apps">开始使用</MojiButton>
          <MojiButton variant="ghost" href="https://github.com/Lyco-team/lilyco-ui">
            GitHub
          </MojiButton>
        </div>
      </div>
      <div style={{ marginTop: 32 }}>
        <MojiSearch
          inputRef={input}
          value={query}
          onChange={setQuery}
          onClear={() => {
            setQuery("");
            input.current?.focus();
          }}
          placeholder="搜索应用"
          clearLabel="清空"
          icon={Search}
        />
      </div>
      <MojiSection title="应用" headingId="apps" action={<a href="#apps">全部</a>}>
        <MojiList>
          {shown.map((a) => (
            <MojiRow
              key={a.title}
              href="#apps"
              icon={a.icon}
              title={a.title}
              description={a.desc}
              meta={a.meta}
            />
          ))}
        </MojiList>
        {!shown.length && <p className="moji-muted">没有找到匹配的应用。</p>}
      </MojiSection>
      <MojiSection title="两列布局" headingId="grid">
        <MojiList layout="grid">
          {apps.map((a) => (
            <MojiRow key={a.title} href="#grid" title={a.title} description={a.desc} external />
          ))}
        </MojiList>
      </MojiSection>
    </MojiShell>
  );
}
