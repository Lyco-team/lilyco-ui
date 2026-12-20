import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { buildUiMessages } from "./i18n-toml.mjs";
import {
  createTranslator,
  formatMessage,
  getUiMessages,
  uiMessages,
} from "../dist-lib/i18n.js";

test("uiMessages compiled from TOML keeps zh/en key parity and non-empty strings", () => {
  const zh = getUiMessages("zh");
  const en = getUiMessages("en");
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort());
  for (const section of Object.keys(zh)) {
    assert.deepEqual(
      Object.keys(zh[section]).sort(),
      Object.keys(en[section]).sort(),
    );
  }
  assert.equal(zh.a11y.skipToMain, "跳到主要内容");
  assert.equal(en.a11y.skipToMain, "Skip to main content");
});

test("createTranslator interpolates parameters and preserves unknown tokens", () => {
  const tZh = createTranslator(uiMessages, "zh");
  const tEn = createTranslator(uiMessages, "en");
  assert.equal(tZh("command.executed", { label: "切换外观" }), "已执行：切换外观");
  assert.equal(tEn("a11y.themeChanged", { mode: "Dark" }), "Theme switched to Dark");
  assert.equal(formatMessage("Hello {name} {missing}", { name: "Lyco" }), "Hello Lyco {missing}");
});

test("buildUiMessages rejects mismatched locale keys or empty strings", () => {
  const dir = mkdtempSync(join(tmpdir(), "lyco-i18n-"));
  try {
    const badMismatch = join(dir, "mismatch.toml");
    const badEmpty = join(dir, "empty.toml");
    const out = join(dir, "out.ts");
    writeFileSync(
      badMismatch,
      '[zh.a]\nx = "1"\n[en.a]\ny = "1"\n',
      "utf8",
    );
    writeFileSync(
      badEmpty,
      '[zh.a]\nx = "   "\n[en.a]\nx = "ok"\n',
      "utf8",
    );
    assert.throws(() => buildUiMessages(badMismatch, out), /mismatch/i);
    assert.throws(() => buildUiMessages(badEmpty, out), /Empty i18n message/i);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
