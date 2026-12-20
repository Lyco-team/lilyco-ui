import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "smol-toml";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const inputPath = resolve(root, "locales/ui.toml");
const outputPath = resolve(root, "src/i18n/messages.generated.ts");

function collectShape(node, prefix = "") {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    throw new Error(`Invalid i18n table at "${prefix || "root"}"`);
  }
  const keys = [];
  for (const [key, value] of Object.entries(node).sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      if (!value.trim()) {
        throw new Error(`Empty i18n message at "${path}"`);
      }
      keys.push(path);
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      keys.push(...collectShape(value, path));
    } else {
      throw new Error(`Unsupported i18n value type at "${path}"`);
    }
  }
  return keys;
}

export function buildUiMessages(tomlPath = inputPath, outPath = outputPath) {
  const raw = readFileSync(tomlPath, "utf8");
  const parsed = parse(raw);
  const zhKeys = collectShape(parsed.zh, "zh").map((k) => k.slice(3));
  const enKeys = collectShape(parsed.en, "en").map((k) => k.slice(3));
  if (JSON.stringify(zhKeys) !== JSON.stringify(enKeys)) {
    throw new Error(
      `i18n key mismatch between zh and en:\nzh: ${zhKeys.join(", ")}\nen: ${enKeys.join(", ")}`,
    );
  }
  const content = [
    "// Auto-generated from locales/ui.toml by scripts/i18n-toml.mjs. Do not edit manually.",
    `export const uiMessages = ${JSON.stringify({ zh: parsed.zh, en: parsed.en }, null, 2)} as const;`,
    "",
    "export type UiLocale = keyof typeof uiMessages;",
    "export type UiMessages = (typeof uiMessages)[UiLocale];",
    "",
  ].join("\n");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, content, "utf8");
  return { zhCount: zhKeys.length, enCount: enKeys.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const stats = buildUiMessages();
  console.log(`Generated src/i18n/messages.generated.ts (${stats.zhCount} keys x 2 locales)`);
}
