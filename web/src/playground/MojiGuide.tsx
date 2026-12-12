import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  ChevronRight,
  Search,
} from "lucide-react";
import "./moji.css";

const palette = [
  ["rail", "侧栏"],
  ["inset", "列表底"],
  ["canvas", "画布"],
  ["control", "输入"],
  ["hover", "悬停"],
  ["active", "选中"],
  ["line", "分隔"],
  ["muted", "辅助文字"],
  ["text", "正文"],
];
const titles = ["小辣椒与萝卜头", "山间来信", "星海漫游"];
const modes = ["默认", "加载中", "无结果", "服务异常"] as const;
type Mode = (typeof modes)[number];

function SearchExample() {
  const input = useRef<HTMLInputElement>(null);
  const returnTo = useRef("");
  const [mode, setMode] = useState<Mode>("默认");
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const [selected, select] = useState("");
  const matches = titles.filter((title) => title.includes(term));
  function submit() {
    setTerm(query.trim());
    select("");
    setMode("默认");
  }

  return (
    <section id="example">
      <h2>01　搜索与反馈</h2>
      <p>输入「星海」试搜，或切换状态。示例使用本地数据，重试会保留输入。</p>
      <div className="m-options" role="group" aria-label="预览状态">
        {modes.map((item) => (
          <button
            key={item}
            aria-pressed={mode === item}
            onClick={() => {
              setMode(item);
              select("");
              if (item === "默认") {
                setQuery("");
                setTerm("");
              }
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <Search size={18} aria-hidden />
        <input
          ref={input}
          aria-label="作品标题"
          placeholder="搜索作品标题"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button aria-label="搜索" type="submit">
          <ArrowUp size={19} />
        </button>
      </form>
      <div className="m-results" aria-live="polite">
        {mode === "服务异常" ? (
          <div className="m-row">
            目录暂时无法加载。
            <button
              onClick={() => {
                submit();
                input.current?.focus();
              }}
            >
              重试
            </button>
          </div>
        ) : mode === "加载中" ? (
          <div className="m-row" role="status">
            正在搜索作品…
          </div>
        ) : mode === "无结果" || !matches.length ? (
          <div className="m-row">
            没有找到作品。
            <button
              onClick={() => {
                setQuery("");
                setTerm("");
                setMode("默认");
                input.current?.focus();
              }}
            >
              查看全部
            </button>
          </div>
        ) : selected ? (
          <div className="m-row">
            <span>《{selected}》 · 作品详情示例</span>
            <button
              autoFocus
              onClick={() => {
                returnTo.current = selected;
                select("");
              }}
            >
              返回列表
            </button>
          </div>
        ) : (
          matches.map((title) => (
            <button
              className="m-row"
              key={title}
              ref={(node) => {
                if (node && returnTo.current === title) {
                  returnTo.current = "";
                  node.focus();
                }
              }}
              onClick={() => select(title)}
            >
              <BookOpen size={18} aria-hidden />
              <span>
                {title}
                <small>第 {titles.indexOf(title) + 1} 卷 · 查看详情</small>
              </span>
              <ChevronRight size={16} aria-hidden />
            </button>
          ))
        )}
      </div>
    </section>
  );
}

export function MojiGuide() {
  return (
    <div data-lilyco-theme="moji" className="moji-guide">
      <nav aria-label="设计指南">
        <a href="./">
          <ArrowLeft size={16} />
          组件工坊
        </a>
        <a href="#example">01　搜索与反馈</a>
        <a href="#tokens">02　色彩与层次</a>
        <a href="#layout">03　排版与布局</a>
        <a href="#review">04　交付检查</a>
      </nav>
      <main>
        <header>
          <small>LILYCO UI　/　内容界面</small>
          <h1>墨页设计规范</h1>
          <p>
            让读者先找到作品，再进入阅读。把状态放在操作旁，把营销留在用户主动打开的权益页。
          </p>
        </header>
        <SearchExample />
        <section id="tokens">
          <h2>02　色彩与层次</h2>
          <p>
            在内容容器设置 <code>data-lilyco-theme="moji"</code>
            。背景用明度区分，关键说明使用辅助文字色或正文色。
          </p>
          {palette.map(([name, label]) => (
            <div className="m-swatch" key={name}>
              <i style={{ background: "var(--moji-" + name + ")" }} />
              {label}
              <code>--moji-{name}</code>
            </div>
          ))}
        </section>
        <section id="layout">
          <h2>03　排版与布局</h2>
          <p>
            主栏最大宽度 768 px，左右各留 16 px。宽屏侧栏占 264
            px。窄屏将页内目录移到顶部，产品导航可收进抽屉。
          </p>
          <div className="m-type">
            <strong>墨页</strong>28 px · 页面标题
          </div>
          <div className="m-type">
            <b>继续阅读</b>16 px · 分区标题
          </div>
          <div className="m-type">
            <span>第 3 卷 · 第 8 页</span>14 px · 列表正文
          </div>
        </section>
        <section id="review">
          <h2>04　交付检查</h2>
          <ul>
            <li>键盘可完成搜索、打开详情、返回和重试，焦点始终可见。</li>
            <li>320 px 宽度下，长标题和操作按钮可换行，正文无横向滚动。</li>
            <li>
              断网、空结果和未登录各自有明确提示。读者返回后仍能找到原作品。
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
