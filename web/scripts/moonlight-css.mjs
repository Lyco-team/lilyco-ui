// Build standalone, zero-based layers from the exact chapter's single source of timing.
import postcss from "postcss";
import { readFileSync, writeFileSync } from "node:fs";
const folder = new URL("../src/components/cowardly-witch/", import.meta.url);
const source = postcss.parse(
  readFileSync(new URL("cowardly-witch-exact.css", folder), "utf8"),
);
const out = postcss.parse(`
.lyco-moon{position:absolute;inset:0;overflow:hidden;pointer-events:none;isolation:isolate}
.lyco-moon *{box-sizing:border-box;margin:0;padding:0}
`);
const frames = new Set();
const starts = { light: 6, shutter: 4.8, poster: 6 };
const prefix = ".version-2__stage-1 ";
source.walkRules((rule) => {
  const kind = rule.selector.slice(prefix.length + 1).split(/[ .:,]/)[0];
  if (!rule.selector.startsWith(prefix) || !Object.hasOwn(starts, kind)) return;
  const copy = rule.clone({
    selector: rule.selector.replaceAll(prefix, ".lyco-moon "),
  });
  copy.walkDecls("animation", (decl) => {
    decl.value = decl.value
      .split(",")
      .map((animation) => {
        const parts = animation.trim().split(/\s+/);
        if (!/^\d+(\.\d+)?s$/.test(parts[3])) throw Error(animation);
        frames.add(parts[0]);
        parts[0] = "lyco-moon-" + parts[0];
        parts[3] =
          Math.round(1000 * (parseFloat(parts[3]) - starts[kind])) + "ms";
        return parts.join(" ");
      })
      .join(",");
  });
  if (rule.parent.type === "atrule")
    out.append(rule.parent.clone({ nodes: [] }).append(copy));
  else out.append(copy);
});
source.walkAtRules("keyframes", (rule) => {
  if (frames.delete(rule.params))
    out.append(rule.clone({ params: "lyco-moon-" + rule.params }));
});
if (frames.size || out.nodes.length < 80)
  throw Error("Incomplete moonlight CSS");
out.append(
  postcss.parse(`
.lyco-moon[data-paused=true] *,.lyco-moon[data-paused=true] *::before,.lyco-moon[data-paused=true] *::after{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.lyco-moon{display:none}}
`).nodes,
);
writeFileSync(new URL("moonlight.generated.css", folder), out.toString());
