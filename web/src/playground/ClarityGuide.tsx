import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Code2,
  Copy,
  Layers,
  Languages,
  Moon,
  Sun,
  PanelsTopLeft,
  Command as CommandIcon,
} from "lucide-react";
import {
  CommandPalette,
  CommandMenu,
  ClarityShell,
  Kbd,
  commandLabels,
  type ClarityCommand,
} from "../clarity";
import { usePreferences } from "../preferences";
import "./clarity-guide.css";

type CopyText = Record<
  | "home"
  | "copy"
  | "copied"
  | "clarity_title"
  | "clarity_intro"
  | "clarity_shortcuts"
  | "clarity_refs"
  | "clarity_usage"
  | "clarity_example"
  | "clarity_error"
  | "clarity_search",
  string
> &
  Record<
    "clarity_groups" | "clarity_actions" | "clarity_notes" | "clarity_keys",
    string[]
  >;
declare const __GUIDE__: Record<"zh" | "en", CopyText>;

const resources = [
  ["Scalar", "https://scalar.com/products/api-references/integrations/html-js"],
  ["Linear", "https://linear.app/changelog/2019-10-07-contextual-command-menu"],
  ["Raycast", "https://manual.raycast.com/command-aliases-and-hotkeys"],
  ["shadcn/ui", "https://ui.shadcn.com/docs/components/command"],
  ["Vercel", "https://vercel.com/geist/command-menu"],
  ["VS Code", "https://code.visualstudio.com/api/extension-guides/command"],
];
const sample = (
  language: "en" | "zh",
) => `import { CommandPalette, commandLabels } from "@lyco-team/lilyco-ui/clarity";
import "@lyco-team/lilyco-ui/clarity.css";

export function Search() {
  return <CommandPalette
    labels={commandLabels.${language}}
    commands={[{
      id: "home", label: "${language === "zh" ? "首页" : "Home"}", keywords: ["home"],
      run: () => location.assign("/")
    }]}
  />;
}`;

export function ClarityGuide() {
  const prefs = usePreferences();
  const { language, mode } = prefs;
  const t = __GUIDE__[language];
  const snippet = sample(language);
  const a = t.clarity_actions;
  const [status, setStatus] = useState("");
  useEffect(() => {
    document.title = t.clarity_title + " · Lilyco UI";
    setStatus("");
  }, [t]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setStatus(t.copied);
    } catch {
      setStatus(t.clarity_error);
    }
  }
  function jump(id: string) {
    const target = document.getElementById(id);
    target?.focus();
    target?.scrollIntoView({ block: "start" });
  }
  const commands: ClarityCommand[] = [
    {
      id: "moji",
      label: a[0],
      group: t.clarity_groups[0],
      icon: <BookOpen />,
      hint: "Moji",
      run: () => location.assign("?guide=moji"),
    },
    {
      id: "plans",
      label: a[1],
      group: t.clarity_groups[0],
      icon: <PanelsTopLeft />,
      hint: "Plans",
      run: () => location.assign("?guide=plans"),
    },
    {
      id: "theme",
      label: a[mode === "light" ? 2 : 3],
      group: t.clarity_groups[1],
      keywords: ["theme", "主题", "外观"],
      icon: mode === "light" ? <Moon /> : <Sun />,
      run: () => prefs.chooseMode(mode === "dark" ? "light" : "dark"),
    },
    {
      id: "language",
      label: a[language === "zh" ? 4 : 5],
      group: t.clarity_groups[1],
      keywords: ["语言", "language", "english", "中文"],
      icon: <Languages />,
      run: () => prefs.chooseLanguage(language === "zh" ? "en" : "zh"),
    },
    {
      id: "copy",
      label: a[6],
      group: t.clarity_groups[2],
      icon: <Copy />,
      run: copy,
    },
    {
      id: "usage",
      label: a[7],
      group: t.clarity_groups[2],
      icon: <Code2 />,
      run: () => jump("usage"),
    },
  ];
  const menu = { commands, mode, labels: commandLabels[language] };
  return (
    <ClarityShell
      mode={mode}
      sidebar={
        <div className="lc-guide-nav">
          <a className="lc-brand" href="?">
            <Layers aria-hidden /> Lilyco UI <small>v{__LYCO_VERSION__}</small>
          </a>
          <CommandPalette
            {...menu}
            historyKey="lyco.clarity.recent"
            triggerLabel={t.clarity_search}
          />
          <nav aria-label="Clarity">
            <a href="#commands" aria-current="page">
              <CommandIcon />
              {t.clarity_title}
            </a>
            <a href="#usage">
              <Code2 />
              {t.clarity_usage}
            </a>
            <a href="?guide=moji">
              <BookOpen />
              Moji
            </a>
            <a href="?guide=plans">
              <PanelsTopLeft />
              Plans
            </a>
          </nav>
          <a href="?">
            <ArrowLeft />
            {t.home}
          </a>
        </div>
      }
      inspector={
        <div className="lc-guide-side">
          <h2>{t.clarity_shortcuts}</h2>
          {[
            /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K",
            "↑ ↓",
            "↵",
            "Esc",
          ].map((key, i) => (
            <div key={key}>
              <span>{t.clarity_keys[i]}</span>
              <Kbd>{key}</Kbd>
            </div>
          ))}
          <h2>{t.clarity_refs}</h2>
          {resources.map(([name, href], i) => (
            <a key={name} href={href} target="_blank" rel="noreferrer">
              <strong>{name}</strong>
              <span>{t.clarity_notes[i]}</span>
              <ArrowUpRight aria-hidden size={14} />
            </a>
          ))}
        </div>
      }
    >
      <div className="lc-guide-main">
        <div className="lc-guide-tools">
          <span>
            Lilyco UI <b>/</b> Clarity
          </span>
          <button
            onClick={commands[3].run}
            aria-label={
              (language === "zh" ? "EN " : "中文 ") + commands[3].label
            }
          >
            <Languages size={17} />
            {language === "zh" ? "EN" : "中文"}
          </button>
          <button onClick={commands[2].run} aria-label={commands[2].label}>
            {commands[2].icon}
          </button>
        </div>
        <h1 id="commands">{t.clarity_title}</h1>
        <p>{t.clarity_intro}</p>
        <h2>{t.clarity_example}</h2>
        <CommandMenu {...menu} />
        <div role="status">{status}</div>
        <div className="lc-guide-tools">
          <h2 tabIndex={-1} id="usage">
            {t.clarity_usage}
          </h2>
          <button onClick={copy}>
            <Copy size={15} />
            {t.copy}
          </button>
        </div>
        <pre>
          <code>{snippet}</code>
        </pre>
      </div>
    </ClarityShell>
  );
}
