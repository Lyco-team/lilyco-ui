import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export interface QuickstartTutorialProps {
  lang: "zh" | "en";
  heading: string;
  intro: string;
  stepLabels: string[];
  recipeLabels: string[];
  copyLabel: string;
  copiedLabel: string;
}

const INSTALL_CMDS: Record<"npm" | "bun" | "pnpm", string> = {
  npm: "npm install @lyco-team/lilyco-ui lucide-react",
  bun: "bun add @lyco-team/lilyco-ui lucide-react",
  pnpm: "pnpm add @lyco-team/lilyco-ui lucide-react",
};

const STYLE_SNIPPET = `// 1. 必选：Moji 主题 + 商业组件 + 17 个轻量动效原语 (仅 13 KB)
import "@lyco-team/lilyco-ui/styles.css";

// 2. 可选：需要 IrisScene / IrisRecord / RouteSignal 时引入 (5 KB)
import "@lyco-team/lilyco-ui/iris.css";

// 3. 可选：仅当按需使用 1:1 魔女精确复刻子路径时引入
import "@lyco-team/lilyco-ui/cowardly-witch.css";`;

const STYLE_SNIPPET_EN = `// 1. Core: Moji theme + commercial components + 17 motion primitives (13 KB)
import "@lyco-team/lilyco-ui/styles.css";

// 2. Optional: IrisScene / IrisRecord / RouteSignal (5 KB)
import "@lyco-team/lilyco-ui/iris.css";

// 3. Optional: Only when importing the 1:1 Cowardly Witch subpath
import "@lyco-team/lilyco-ui/cowardly-witch.css";`;

const RECIPES_ZH = [
  `import { Preferences, usePreferences } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function App() {
  const prefs = usePreferences();
  return (
    <main data-lilyco-theme="moji" data-mode={prefs.mode} style={{ minHeight: "100dvh", padding: 24 }}>
      <Preferences
        state={prefs}
        labels={{ language: "语言", theme: "外观", auto: "跟随系统", dark: "深色", light: "浅色", zh: "简中", en: "English" }}
      />
      <h1>我的墨页应用</h1>
    </main>
  );
}`,
  `import { useState } from "react";
import { IrisScene, IrisRecord, type IrisTone } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/iris.css";

export function SkyHero() {
  const [tone, setTone] = useState<IrisTone>("dusk");
  return (
    <div style={{ background: "#1b274c", borderRadius: 20, padding: 24 }}>
      <IrisScene tone={tone} />
      <IrisRecord tone={tone} playing />
      <button onClick={() => setTone(tone === "dusk" ? "tide" : "dusk")}>切换天空配色</button>
    </div>
  );
}`,
  `import { ViewfinderReveal, RadialFillButton, RingRippleBurst } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function MotionDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ height: 320, borderRadius: 16, overflow: "hidden" }}>
        <ViewfinderReveal title="LILYCO UI" subtitle="PURE CSS CHOREOGRAPHY" />
      </div>
      <RadialFillButton variant="pill" fillColor="#4aa9a4">
        中心圆形扩散按钮
      </RadialFillButton>
      <RingRippleBurst color1="#faf7d9" color2="#283c5f" size={120} loop />
    </div>
  );
}`,
  `// 14 个 1:1 精确复刻组件均可独立引入（独立子路径，不影响主包体积）
import { Effect1, Effect2, VersionView, LastChapter } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function ExactUnitDemo() {
  return (
    <div className="cowardly-witch" style={{ position: "relative", height: 480, overflow: "hidden" }}>
      <VersionView version="1" />
    </div>
  );
}`,
];

const RECIPES_EN = [
  `import { Preferences, usePreferences } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function App() {
  const prefs = usePreferences();
  return (
    <main data-lilyco-theme="moji" data-mode={prefs.mode} style={{ minHeight: "100dvh", padding: 24 }}>
      <Preferences
        state={prefs}
        labels={{ language: "Language", theme: "Theme", auto: "System", dark: "Dark", light: "Light", zh: "Chinese", en: "English" }}
      />
      <h1>My Moji App</h1>
    </main>
  );
}`,
  `import { useState } from "react";
import { IrisScene, IrisRecord, type IrisTone } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/iris.css";

export function SkyHero() {
  const [tone, setTone] = useState<IrisTone>("dusk");
  return (
    <div style={{ background: "#1b274c", borderRadius: 20, padding: 24 }}>
      <IrisScene tone={tone} />
      <IrisRecord tone={tone} playing />
      <button onClick={() => setTone(tone === "dusk" ? "tide" : "dusk")}>Switch sky tone</button>
    </div>
  );
}`,
  `import { ViewfinderReveal, RadialFillButton, RingRippleBurst } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function MotionDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ height: 320, borderRadius: 16, overflow: "hidden" }}>
        <ViewfinderReveal title="LILYCO UI" subtitle="PURE CSS CHOREOGRAPHY" />
      </div>
      <RadialFillButton variant="pill" fillColor="#4aa9a4">
        Radial Fill Button
      </RadialFillButton>
      <RingRippleBurst color1="#faf7d9" color2="#283c5f" size={120} loop />
    </div>
  );
}`,
  `// All 14 1:1 exact replica components are tree-shakable via a dedicated subpath
import { Effect1, Effect2, VersionView, LastChapter } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function ExactUnitDemo() {
  return (
    <div className="cowardly-witch" style={{ position: "relative", height: 480, overflow: "hidden" }}>
      <VersionView version="1" />
    </div>
  );
}`,
];

function CodeBox({
  code,
  copyLabel,
  copiedLabel,
}: {
  code: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div
      style={{
        background: "var(--moji-inset)",
        border: "1px solid var(--moji-line)",
        borderRadius: 12,
        overflow: "hidden",
        marginTop: 8,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "4px 8px",
          borderBottom: "1px solid var(--moji-line)",
          background: "var(--moji-control)",
        }}
      >
        <button
          type="button"
          onClick={onCopy}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            minHeight: 44,
            padding: "6px 12px",
            borderRadius: 8,
            border: "1px solid var(--moji-line)",
            background: "var(--moji-inset)",
            color: "var(--moji-text)",
            fontSize: 12,
            lineHeight: "16px",
            cursor: "pointer",
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre
        style={{
          margin: 0,
          padding: "14px 16px",
          overflowX: "auto",
          overscrollBehaviorX: "contain",
          fontSize: 13,
          lineHeight: 1.6,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          color: "var(--moji-text)",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function QuickstartTutorial({
  lang,
  heading,
  intro,
  stepLabels,
  recipeLabels,
  copyLabel,
  copiedLabel,
}: QuickstartTutorialProps) {
  const [pm, setPm] = useState<"npm" | "bun" | "pnpm">("npm");
  const [recipeIdx, setRecipeIdx] = useState(0);
  const recipes = lang === "zh" ? RECIPES_ZH : RECIPES_EN;

  return (
    <section id="quickstart">
      <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Terminal size={18} aria-hidden />
        00　{heading}
      </h2>
      <p>{intro}</p>

      {/* Step 1: Install */}
      <div style={{ marginTop: 18 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
          1. {stepLabels[0]}
        </div>
        <div className="m-options" role="group" aria-label="Package manager">
          {(["npm", "bun", "pnpm"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={pm === key}
              onClick={() => setPm(key)}
            >
              {key}
            </button>
          ))}
        </div>
        <CodeBox
          code={INSTALL_CMDS[pm]}
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
        />
      </div>

      {/* Step 2: Import CSS */}
      <div style={{ marginTop: 22 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
          2. {stepLabels[1]}
        </div>
        <CodeBox
          code={lang === "zh" ? STYLE_SNIPPET : STYLE_SNIPPET_EN}
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
        />
      </div>

      {/* Step 3: Interactive component recipes */}
      <div style={{ marginTop: 22 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
          3. {stepLabels[2]}
        </div>
        <div className="m-options" role="group" aria-label={stepLabels[2]}>
          {recipeLabels.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-pressed={recipeIdx === idx}
              onClick={() => setRecipeIdx(idx)}
            >
              {label}
            </button>
          ))}
        </div>
        <CodeBox
          code={recipes[recipeIdx] ?? recipes[0]}
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
        />
      </div>
    </section>
  );
}
