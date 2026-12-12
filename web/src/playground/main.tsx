import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./playground.css";
import { PlaygroundApp } from "./App";
import { MojiGuide } from "./MojiGuide";

const guide = new URLSearchParams(location.search).get("guide") === "moji";
if (guide) document.title = "墨页设计规范 · Lilyco UI";
const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      {guide ? <MojiGuide /> : <PlaygroundApp />}
    </StrictMode>
  );
}
