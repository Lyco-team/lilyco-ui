import { MoonlightShutters, MoonlightPoster, MoonlightBeams } from "../components/cowardly-witch/Moonlight";
import moonSource from "../components/cowardly-witch/Moonlight.tsx?raw";
import layersSource from "../components/cowardly-witch/MoonlightLayers.tsx?raw";
import "../components/cowardly-witch/moonlight.generated.css";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  CowardlyWitchExact,
  Effect1,
  Effect2,
  Effect3,
  ExactMenu,
  LastChapter,
  Prologue,
  Version1,
  Version2,
  Version3,
  Version4,
  Version5,
  Version6,
  VersionView,
} from "../components/cowardly-witch";

import exactAllSource from "../components/cowardly-witch/CowardlyWitchExact.tsx?raw";
import prologueSource from "../components/cowardly-witch/Prologue.tsx?raw";
import versionViewSource from "../components/cowardly-witch/VersionView.tsx?raw";
import effect1Source from "../components/cowardly-witch/Effect1.tsx?raw";
import effect2Source from "../components/cowardly-witch/Effect2.tsx?raw";
import effect3Source from "../components/cowardly-witch/Effect3.tsx?raw";
import version1Source from "../components/cowardly-witch/Version1.tsx?raw";
import version2Source from "../components/cowardly-witch/Version2.tsx?raw";
import version3Source from "../components/cowardly-witch/Version3.tsx?raw";
import version4Source from "../components/cowardly-witch/Version4.tsx?raw";
import version5Source from "../components/cowardly-witch/Version5.tsx?raw";
import version6Source from "../components/cowardly-witch/Version6.tsx?raw";
import menuSource from "../components/cowardly-witch/Menu.tsx?raw";
import lastChapterSource from "../components/cowardly-witch/LastChapter.tsx?raw";

export type ExactUnitId =
  | "all"
  | "Prologue"
  | "VersionView"
  | "Effect1"
  | "Effect2"
  | "Effect3"
  | "Version1"
  | "Version2"
  | "MoonlightShutters"
  | "MoonlightPoster"
  | "MoonlightBeams"
  | "Version3"
  | "Version4"
  | "Version5"
  | "Version6"
  | "ExactMenu"
  | "LastChapter";

export interface ExactUnitMeta {
  id: ExactUnitId;
  label: string;
  file: string;
  summary: string;
  source: string;
  usage: string;
}

export const EXACT_UNITS: ExactUnitMeta[] = [
  {
    id: "all",
    label: "整站串联 (All)",
    file: "CowardlyWitchExact.tsx",
    summary: "Prologue → V1~V6 → LastChapter 完整串联 + 全屏 1:1 播放器",
    source: exactAllSource,
    usage: `import { CowardlyWitchExact } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return <CowardlyWitchExact autoAdvance />;
}`,
  },
  {
    id: "Prologue",
    label: "Prologue",
    file: "Prologue.tsx",
    summary: "序幕：圆形画布展开 + 倾斜搜索框摆正 + 星花绽放 + 打字机 + SKIP",
    source: prologueSource,
    usage: `import { Prologue } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Prologue
        onChangeChapter={() => console.log("Next chapter")}
        onSkipChapter={() => console.log("Skipped")}
      />
    </div>
  );
}`,
  },
  {
    id: "VersionView",
    label: "VersionView",
    file: "VersionView.tsx",
    summary: "过场取景器：蓝图网格 + 四角 L 括号 + 四边画线 + 双色块揭示 (version 1~6)",
    source: versionViewSource,
    usage: `import { VersionView } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <VersionView version="1" />
    </div>
  );
}`,
  },
  {
    id: "Effect1",
    label: "Effect1",
    file: "Effect1.tsx",
    summary: "全局微特效 1：双同心圆错峰镂空冲击波 (color1 / color2)",
    source: effect1Source,
    usage: `import { Effect1 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:420, overflow:"hidden", background:"#283c5f" }}>
      <Effect1 standalone color1="#faf7d9" color2="#283c5f" />
    </div>
  );
}`,
  },
  {
    id: "Effect2",
    label: "Effect2",
    file: "Effect2.tsx",
    summary: "全局微特效 2：8 方向放射烟花线束爆发 (color)",
    source: effect2Source,
    usage: `import { Effect2 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:420, overflow:"hidden", background:"#283c5f" }}>
      <Effect2 standalone color="#ffffff" />
    </div>
  );
}`,
  },
  {
    id: "Effect3",
    label: "Effect3",
    file: "Effect3.tsx",
    summary: "全局微特效 3：双同心描边圆环 + 4 道 ±10° 交叉激光线 (color)",
    source: effect3Source,
    usage: `import { Effect3 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:420, overflow:"hidden", background:"#283c5f" }}>
      <Effect3 standalone color="#C45C66" />
    </div>
  );
}`,
  },
  {
    id: "Version1",
    label: "Version1",
    file: "Version1.tsx",
    summary: "V1：大圆弧剪影舞台 (fantasy) + 左右滑门墙与 8 字符下落 (toiro)",
    source: version1Source,
    usage: `import { Version1 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Version1 onChangeChapter={() => console.log("V1 done")} />
    </div>
  );
}`,
  },
  {
    id: "Version2",
    label: "Version2",
    file: "Version2.tsx",
    summary: "V2：2×10 双层百叶快门 + 12×3 光柱棱镜 + 3 层海报 + Satella",
    source: version2Source+"\n// MoonlightLayers.tsx\n"+layersSource,
    usage: `import { Version2 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Version2 onChangeChapter={() => console.log("V2 done")} />
    </div>
  );
}`,
  },
  ...(["MoonlightShutters","MoonlightPoster","MoonlightBeams"] as const).map((id)=>({
    id, label: {MoonlightShutters:"双层百叶",MoonlightPoster:"三层海报",MoonlightBeams:"月光光束"}[id],
    file:"Moonlight.tsx",summary:"月光折射独立图层 · "+id,
    source:moonSource+"\n// MoonlightLayers.tsx\n"+layersSource,
    usage:`import { useState } from "react";
import { ${id} } from "@lyco-team/lilyco-ui/moonlight";
import "@lyco-team/lilyco-ui/moonlight.css";

export function Demo() {
  const [take, replay] = useState(0);
  return <>
    <div style={{ position: "relative", height: 320, background: "#322451" }}>
      <${id} replayKey={take} />
    </div>
    <button type="button" onClick={() => replay(n => n + 1)}>重播</button>
  </>;
}`,
  })),
  {
    id: "Version3",
    label: "Version3",
    file: "Version3.tsx",
    summary: "V3：19 段魔盒开盖→飞球爆裂 + 5×Effect1 + 4×Effect2 + 3 角色卡",
    source: version3Source,
    usage: `import { Version3 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Version3 onChangeChapter={() => console.log("V3 done")} />
    </div>
  );
}`,
  },
  {
    id: "Version4",
    label: "Version4",
    file: "Version4.tsx",
    summary: "V4：四象限对撞 + 3×Effect3 激光 + 4×Effect1/2 + Stage 2 翻条文字",
    source: version4Source,
    usage: `import { Version4 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Version4 onChangeChapter={() => console.log("V4 done")} />
    </div>
  );
}`,
  },
  {
    id: "Version5",
    label: "Version5",
    file: "Version5.tsx",
    summary: "V5：双层滴漆 + 5×5 弹跳球矩阵 + 5 色闪屏 + 三分屏 Effect1 跳跃",
    source: version5Source,
    usage: `import { Version5 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Version5 onChangeChapter={() => console.log("V5 done")} />
    </div>
  );
}`,
  },
  {
    id: "Version6",
    label: "Version6",
    file: "Version6.tsx",
    summary: "V6：4 分屏每列独立内框 + Effect2 烟花 + 双层高速闭合快门",
    source: version6Source,
    usage: `import { Version6 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <Version6 onChangeChapter={() => console.log("V6 done")} />
    </div>
  );
}`,
  },
  {
    id: "ExactMenu",
    label: "ExactMenu",
    file: "Menu.tsx",
    summary: "独立波点大字母背景 + 侧边缝线抽屉菜单 (state: open | close)",
    source: menuSource,
    usage: `import { useState } from "react";
import { ExactMenu } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  const [state, setState] = useState<"none" | "open" | "close">("open");
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <ExactMenu
        state={state}
        onClose={() => setState("close")}
        onNavigate={(route) => console.log("Go:", route)}
      />
    </div>
  );
}`,
  },
  {
    id: "LastChapter",
    label: "LastChapter",
    file: "LastChapter.tsx",
    summary: "终章主视觉：缝线框 + 悬挂星月 + 弯月 Logo + 圆形扩散 SNS 导航 + 抽屉",
    source: lastChapterSource,
    usage: `import { LastChapter } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function Demo() {
  return (
    <div className="cowardly-witch" style={{ position:"relative", height:520, overflow:"hidden" }}>
      <LastChapter onNavigate={(route) => console.log("Navigate:", route)} />
    </div>
  );
}`,
  },
];

export interface ExactComponentStageProps {
  unit: ExactUnitId;
  autoAdvance: boolean;
  replayKey: number;
  versionNum: "1" | "2" | "3" | "4" | "5" | "6";
  onReplay: () => void;
}

export function ExactComponentStage({
  unit,
  autoAdvance,
  replayKey,
  versionNum,
  onReplay,
}: ExactComponentStageProps) {
  const [menuOpen, setMenuOpen] = useState<"open" | "close">("open");

  if (unit === "all") {
    return <CowardlyWitchExact autoAdvance={autoAdvance} />;
  }

  const isDarkEffect =
    unit.startsWith("Moonlight") || unit === "Effect1" || unit === "Effect2" || unit === "Effect3";

  return (
    <div
      className={`relative h-[520px] w-full overflow-hidden rounded-2xl border border-border shadow-xl ${
        isDarkEffect ? "bg-[#283c5f]" : "bg-white"
      }`}
    >
      <div key={`${unit}-${replayKey}-${versionNum}`} className="cowardly-witch">
        {unit === "Prologue" && <Prologue />}
        {unit === "VersionView" && <VersionView version={versionNum} />}
        {unit === "Effect1" && (
          <div className="relative h-full w-full">
            <Effect1 standalone color1="#faf7d9" color2="#283c5f" className="eff-0" />

          </div>
        )}
        {unit === "Effect2" && (
          <div className="relative h-full w-full">
            <Effect2 standalone color="#ffffff" className="eff-0" />

          </div>
        )}
        {unit === "Effect3" && (
          <div className="relative h-full w-full">
            <Effect3 standalone color="#ffdf94" className="eff-1" />

          </div>
        )}
        {unit === "MoonlightShutters" && <MoonlightShutters />}
        {unit === "MoonlightPoster" && <MoonlightPoster />}
        {unit === "MoonlightBeams" && <MoonlightBeams />}
        {unit === "Version1" && <Version1 />}
        {unit === "Version2" && <Version2 />}
        {unit === "Version3" && <Version3 />}
        {unit === "Version4" && <Version4 />}
        {unit === "Version5" && <Version5 />}
        {unit === "Version6" && <Version6 />}
        {unit === "ExactMenu" && (
          <ExactMenu
            state={menuOpen}
            onClose={() => setMenuOpen("close")}
          />
        )}
        {unit === "LastChapter" && <LastChapter />}
      </div>

      {/* Standalone unit top-left badge + bottom replay bar */}
      <div className="absolute bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-[1000] flex max-w-[calc(100%-16px)] -translate-x-1/2 items-center gap-2 overflow-x-auto whitespace-nowrap rounded-full bg-[#141416]/85 px-3 py-1.5 text-xs text-white backdrop-blur-md">
        <span className="font-mono font-bold text-emerald-400 shrink-0">{unit}</span>
        {unit === "ExactMenu" && (
          <button
            type="button"
            onClick={() => setMenuOpen((s) => (s === "open" ? "close" : "open"))}
            className="min-h-9 sm:min-h-7 shrink-0 cursor-pointer rounded-full bg-white/15 px-3 py-1 sm:px-2.5 sm:py-0.5 font-mono hover:bg-white/25"
          >
            {menuOpen === "open" ? "关闭抽屉" : "打开抽屉"}
          </button>
        )}
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-9 sm:min-h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 sm:px-2.5 sm:py-0.5 font-mono font-semibold text-white hover:bg-emerald-500"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重播 {unit}
        </button>
      </div>
    </div>
  );
}
