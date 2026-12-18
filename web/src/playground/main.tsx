import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./playground.css";
import "../clarity/clarity.css";

// Load only the selected guide. The command reference doesn't need the full OpenUI showcase.
async function boot(root: HTMLElement) {
  const guide = new URLSearchParams(location.search).get("guide");
  const Page =
    guide === "clarity"
      ? (await import("./ClarityGuide")).ClarityGuide
      : guide === "plans"
        ? (await import("./PlansGuide")).PlansGuide
        : guide === "moji"
          ? (await import("./MojiGuide")).MojiGuide
          : guide === "moji-kit"
            ? (await import("./MojiKit")).MojiKit
            : (await import("./App")).PlaygroundApp;
  createRoot(root).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
const root = document.getElementById("root");
if (root)
  void boot(root).catch(() => {
    const retry = document.createElement("a");
    retry.href = location.href;
    retry.textContent = navigator.language.startsWith("zh")
      ? "载入失败，重新加载"
      : "Load failed. Retry";
    root.replaceChildren(retry);
  });
