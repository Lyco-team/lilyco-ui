import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("tokens.css implements native light-dark(), optical typography, M3 corners, and coarse touch targets", () => {
  const css = readFileSync(resolve(root, "src/tokens/tokens.css"), "utf8");
  assert.match(css, /color-scheme:\s*light dark/);
  assert.match(css, /--lyco-sys-surface:\s*light-dark\(/);
  assert.match(css, /--lyco-sys-on-surface:\s*light-dark\(/);
  assert.match(css, /--lyco-sys-outline-variant:\s*light-dark\(/);
  assert.match(css, /--lyco-sys-corner-xl:\s*24px/);
  assert.match(css, /@media\s*\(pointer:\s*coarse\)/);
  assert.match(css, /@media\s*\(forced-colors:\s*active\)/);
  assert.match(css, /inset-inline-start:/);
});

test("studio.css implements @container grids, hover/pointer capability isolation, RTL mirroring, and a11y guards", () => {
  const css = readFileSync(resolve(root, "src/studio/studio.css"), "utf8");
  assert.match(css, /container-type:\s*inline-size/);
  assert.match(css, /@container\s+studio-gallery\s*\(min-width:\s*816px\)/);
  assert.match(css, /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/);
  assert.match(css, /@media\s*\(pointer:\s*coarse\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media\s*\(forced-colors:\s*active\)/);
  assert.match(css, /:dir\(rtl\)/);
  assert.match(css, /100dvh/);
  assert.match(css, /overscroll-behavior:\s*contain/);
  assert.match(css, /touch-action:\s*manipulation/);
  assert.match(css, /padding-inline:/);
  assert.match(css, /border-start-start-radius:/);
});

test("moji.css, clarity.css, and data-viz.css share light-dark() tokens and logical properties", () => {
  for (const rel of [
    "src/moji/moji.css",
    "src/clarity/clarity.css",
    "src/data-viz/data-viz.css",
  ]) {
    const css = readFileSync(resolve(root, rel), "utf8");
    assert.match(css, /color-scheme:\s*light dark/, `${rel} missing light dark color-scheme`);
    assert.match(css, /light-dark\(/, `${rel} missing light-dark() tokens`);
    assert.match(css, /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/, `${rel} missing pointer-fine hover guard`);
    assert.match(css, /padding-inline:|margin-inline|border-inline-/, `${rel} missing CSS logical properties`);
  }
});
