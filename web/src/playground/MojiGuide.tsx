import { IrisRecord } from "../iris/IrisRecord";
import "../iris/record.css";
import { IrisScene, type IrisTone } from "../iris/IrisScene";
import { PortalLink, RouteSignal } from "../iris/RouteSignal";
import "../iris/iris.css";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  ChevronRight,
  Search,
} from "lucide-react";
import {
  Preferences,
  usePreferences,
  type PreferenceLabels,
} from "../preferences";
import { QuickstartTutorial } from "./QuickstartTutorial";
import "./moji.css";

const palette = [
  "rail",
  "inset",
  "canvas",
  "control",
  "hover",
  "active",
  "line",
  "muted",
  "text",
];
const sections = ["quickstart", "example", "tokens", "layout", "review"];
// The build checks the two TOML dictionaries for matching keys and array lengths.
type Copy = PreferenceLabels & {
  scene: string;
  vinyl: string;
  spin: string;
  pause: string;
  tones: string[];
  opening: string;
  offline: string;
  qs_intro: string;
  qs_steps: string[];
  qs_recipes: string[];
  copy: string;
  copied: string;
} & Record<
    | "sections"
    | "states"
    | "titles"
    | "colors"
    | "samples"
    | "roles"
    | "checks",
    string[]
  > &
  Record<
    | "title"
    | "nav"
    | "home"
    | "kicker"
    | "intro"
    | "hint"
    | "preview"
    | "label"
    | "placeholder"
    | "search"
    | "error"
    | "retry"
    | "loading"
    | "empty"
    | "all"
    | "detail"
    | "back"
    | "volume"
    | "tokens"
    | "layout",
    string
  >;
declare const __GUIDE__: Record<"zh" | "en", Copy>;

function SearchExample({ t }: { t: Copy }) {
  const input = useRef<HTMLInputElement>(null);
  const restore = useRef<number | null>(null);
  const [mode, setMode] = useState(0);
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const [selected, select] = useState<number | null>(null);
  const results = t.titles
    .map((_, id) => id)
    .filter((id) =>
      Object.values(__GUIDE__).some((lang) =>
        lang.titles[id].toLowerCase().includes(term),
      ),
    );
  function submit(value: string) {
    setTerm(value.trim().toLowerCase());
    select(null);
    setMode(0);
  }
  function reset() {
    setQuery("");
    submit("");
    input.current?.focus();
  }
  return (
    <section id="example">
      <h2>01　{t.sections[1]}</h2>
      <p>{t.hint}</p>
      <div className="m-options" role="group" aria-label={t.preview}>
        {t.states.map((item, i) => (
          <button
            key={i}
            aria-pressed={mode === i}
            onClick={() => {
              setMode(i);
              select(null);
              if (i === 0) reset();
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
      >
        <Search size={18} aria-hidden />
        <input
          ref={input}
          aria-label={t.label}
          placeholder={t.placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button aria-label={t.search} type="submit">
          <ArrowUp size={19} />
        </button>
      </form>
      <div className="m-results" aria-live="polite">
        {mode === 3 ? (
          <div className="m-row">
            {t.error}
            <button
              onClick={() => {
                submit(query);
                input.current?.focus();
              }}
            >
              {t.retry}
            </button>
          </div>
        ) : mode === 1 ? (
          <div className="m-row" role="status">
            {t.loading}
          </div>
        ) : mode === 2 || !results.length ? (
          <div className="m-row">
            {t.empty}
            <button onClick={reset}>{t.all}</button>
          </div>
        ) : selected !== null ? (
          <div className="m-row">
            <span>
              {t.titles[selected]} · {t.detail}
            </span>
            <button
              autoFocus
              onClick={() => {
                restore.current = selected;
                select(null);
              }}
            >
              {t.back}
            </button>
          </div>
        ) : (
          results.map((id) => (
            <button
              key={id}
              className="m-row"
              ref={(node) => {
                if (node && restore.current === id) {
                  restore.current = null;
                  node.focus();
                }
              }}
              onClick={() => select(id)}
            >
              <BookOpen size={18} aria-hidden />
              <span>
                {t.titles[id]}
                <small>{t.volume.replace("{n}", String(id + 1))}</small>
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
  const state = usePreferences();
  const [playing, setPlaying] = useState(false);
  const [tone, setTone] = useState<IrisTone>("dusk");
  const t = __GUIDE__[state.language];
  useEffect(() => {
    document.title = t.title + " · Lilyco UI";
  }, [t]);
  return (
    <div data-lilyco-theme="moji" data-mode={state.mode} className="moji-guide">
      <nav aria-label={t.nav}>
        <PortalLink href="./">
          <ArrowLeft size={16} />
          {t.home}
        </PortalLink>
        {sections.map((key, i) => (
          <a key={key} href={"#" + key}>
            0{i}　{t.sections[i]}
          </a>
        ))}
      </nav>
      <main>
        <Preferences state={state} labels={t} />
        <header>
          <small>LILYCO UI　/　{t.kicker}</small>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>
        <RouteSignal loading={t.opening} slow={t.offline} />
        <QuickstartTutorial
          lang={state.language}
          heading={t.sections[0]}
          intro={t.qs_intro}
          stepLabels={t.qs_steps}
          recipeLabels={t.qs_recipes}
          copyLabel={t.copy}
          copiedLabel={t.copied}
        />
        <section aria-label={t.scene}>
          <h2>{t.scene}</h2>
          <div
            style={{
              background: "#1b274c",
              borderRadius: 20,
              marginBottom: 12,
            }}
          >
            <div style={{ maxWidth: 430, margin: "auto" }}>
              <IrisScene tone={tone} />
            </div>
          </div>
          <div className="m-options" role="group" aria-label={t.scene}>
            {(
              ["dusk", "tide", "rose", "aurora", "violet", "amber"] as const
            ).map((key, i) => (
              <button
                key={key}
                aria-pressed={tone === key}
                onClick={() => setTone(key)}
              >
                {t.tones[i]}
              </button>
            ))}
          </div>
        </section>
        <section aria-label={t.vinyl}>
          <h2>{t.vinyl}</h2>
          <div
            data-iris-record={tone}
            style={{
              background:
                "linear-gradient(120deg,var(--ir-night),var(--ir-mid))",
              borderRadius: 20,
              padding: 32,
              display: "flex",
              gap: 32,
              alignItems: "center",
              justifyContent: "space-evenly",
              flexWrap: "wrap",
            }}
          >
            <div style={{ width: "min(160px,75%)" }}>
              <IrisRecord tone={tone} playing={playing} />
            </div>
            <button
              style={{ background: "#fff4da", color: "#132044" }}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? t.pause : t.spin}
            </button>
          </div>
        </section>
        <SearchExample t={t} />
        <section id="tokens">
          <h2>02　{t.sections[2]}</h2>
          <p>
            <code>data-lilyco-theme="moji"</code> · {t.tokens}
          </p>
          {palette.map((name, i) => (
            <div className="m-swatch" key={name}>
              <i style={{ background: "var(--moji-" + name + ")" }} />
              {t.colors[i]}
              <code>--moji-{name}</code>
            </div>
          ))}
        </section>
        <section id="layout">
          <h2>03　{t.sections[3]}</h2>
          <p>{t.layout}</p>
          <div className="m-type">
            <strong>{t.samples[0]}</strong>28 px · {t.roles[0]}
          </div>
          <div className="m-type">
            <b>{t.samples[1]}</b>16 px · {t.roles[1]}
          </div>
          <div className="m-type">
            <span>{t.samples[2]}</span>14 px · {t.roles[2]}
          </div>
        </section>
        <a href="?guide=plans">套餐档位卡片 · 交互示例与引入教程 ↗</a>
        <section id="review">
          <h2>04　{t.sections[4]}</h2>
          <ul>
            {t.checks.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
