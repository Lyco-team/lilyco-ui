import { PlansGuide } from "./PlansGuide";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./playground.css";
import { PlaygroundApp } from "./App";
import { MojiGuide } from "./MojiGuide";

const guide = new URLSearchParams(location.search).get("guide");
const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      {guide === "plans" ? (
        <PlansGuide />
      ) : guide === "moji" ? (
        <MojiGuide />
      ) : (
        <PlaygroundApp />
      )}
    </StrictMode>,
  );
}
