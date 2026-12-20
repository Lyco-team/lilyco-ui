// Modifier flags DTO for a single keyboard stroke (>4 fields due to 5 modifier keys).
export interface ModifierFlags {
  mod: boolean;
  ctrl: boolean;
  meta: boolean;
  alt: boolean;
  shift: boolean;
}

export interface KeyStroke {
  key: string;
  modifiers: ModifierFlags;
}

export interface ParsedShortcut {
  raw: string;
  strokes: readonly KeyStroke[];
}

export interface KeyboardEventLike {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  shiftKey: boolean;
  repeat?: boolean;
  defaultPrevented?: boolean;
  isComposing?: boolean;
  keyCode?: number;
}

const KEY_ALIASES: Record<string, string> = {
  esc: "escape",
  return: "enter",
  space: " ",
  spacebar: " ",
  up: "arrowup",
  down: "arrowdown",
  left: "arrowleft",
  right: "arrowright",
  plus: "+",
};

const DISPLAY_KEYS: Record<string, string> = {
  escape: "Esc",
  enter: "↵",
  " ": "Space",
  arrowup: "↑",
  arrowdown: "↓",
  arrowleft: "←",
  arrowright: "→",
  backspace: "⌫",
  delete: "Del",
  tab: "Tab",
};

const SHIFTED_PUNCTUATION = new Set([
  "?",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "+",
  "{",
  "}",
  "|",
  ":",
  '"',
  "<",
  ">",
  "~",
]);

function emptyModifiers(): ModifierFlags {
  return { mod: false, ctrl: false, meta: false, alt: false, shift: false };
}

function normalizeKey(token: string): string {
  const lower = token.toLowerCase();
  return KEY_ALIASES[lower] ?? lower;
}

function parseStroke(rawStroke: string, fullSpec: string): KeyStroke {
  const parts = rawStroke.split("+").filter(Boolean);
  if (!parts.length) {
    throw new Error(`Invalid empty shortcut stroke in "${fullSpec}"`);
  }
  const modifiers = emptyModifiers();
  let key = "";
  for (let i = 0; i < parts.length; i++) {
    const token = parts[i]!.toLowerCase();
    const isLast = i === parts.length - 1;
    if (!isLast && (token === "mod" || token === "cmdorctrl")) {
      modifiers.mod = true;
    } else if (!isLast && (token === "ctrl" || token === "control")) {
      modifiers.ctrl = true;
    } else if (!isLast && (token === "meta" || token === "cmd" || token === "command")) {
      modifiers.meta = true;
    } else if (!isLast && (token === "alt" || token === "option")) {
      modifiers.alt = true;
    } else if (!isLast && token === "shift") {
      modifiers.shift = true;
    } else if (isLast) {
      key = normalizeKey(parts[i]!);
    } else {
      throw new Error(`Unknown modifier "${parts[i]}" in shortcut "${fullSpec}"`);
    }
  }
  if (!key) {
    throw new Error(`Missing key in shortcut "${fullSpec}"`);
  }
  return { key, modifiers };
}

/** Parse a shortcut spec such as `"mod+k"`, `"shift+?"`, or a 2-key sequence `"g h"`. */
export function parseShortcut(spec: string): ParsedShortcut {
  const trimmed = spec.trim();
  if (!trimmed) {
    throw new Error("Shortcut spec must not be empty");
  }
  const tokens = trimmed.split(/\s+/);
  if (tokens.length > 2) {
    throw new Error(`Shortcut sequence supports at most 2 strokes: "${spec}"`);
  }
  return {
    raw: trimmed,
    strokes: tokens.map((token) => parseStroke(token, spec)),
  };
}

export function isBlockedByIme(event: KeyboardEventLike): boolean {
  return Boolean(event.isComposing || event.keyCode === 229);
}

/** Match a single keyboard event against a parsed stroke. */
export function matchesStroke(
  event: KeyboardEventLike,
  stroke: KeyStroke,
): boolean {
  if (event.defaultPrevented || event.repeat || isBlockedByIme(event)) {
    return false;
  }
  const { modifiers, key } = stroke;
  if (event.key.toLowerCase() !== key) return false;
  if (event.altKey !== modifiers.alt) return false;

  if (modifiers.mod) {
    if (event.metaKey === event.ctrlKey) return false;
  } else {
    if (event.ctrlKey !== modifiers.ctrl) return false;
    if (event.metaKey !== modifiers.meta) return false;
  }

  if (SHIFTED_PUNCTUATION.has(key) && !modifiers.shift) {
    return true;
  }
  return event.shiftKey === modifiers.shift;
}

const EDITABLE_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

export function isEditableTarget(
  target: EventTarget | null,
  allowInsideSelector?: string,
): boolean {
  if (typeof Element === "undefined" || !(target instanceof Element)) {
    return false;
  }
  if (!target.closest(EDITABLE_SELECTOR)) return false;
  if (allowInsideSelector && target.closest(allowInsideSelector)) return false;
  return true;
}

export function hasBlockingModal(ignoreSelector?: string): boolean {
  if (typeof document === "undefined") return false;
  const suffix = ignoreSelector ? `:not(${ignoreSelector})` : "";
  return Boolean(
    document.querySelector(
      `dialog[open]${suffix}, [role="dialog"][aria-modal="true"]${suffix}`,
    ),
  );
}

function formatStrokeTokens(stroke: KeyStroke, isMac: boolean): string[] {
  const { modifiers, key } = stroke;
  const out: string[] = [];
  if (modifiers.mod) out.push(isMac ? "⌘" : "Ctrl");
  if (modifiers.ctrl) out.push(isMac ? "⌃" : "Ctrl");
  if (modifiers.alt) out.push(isMac ? "⌥" : "Alt");
  if (modifiers.shift) out.push(isMac ? "⇧" : "Shift");
  if (modifiers.meta) out.push(isMac ? "⌘" : "Meta");
  const display = DISPLAY_KEYS[key] ?? (key.length === 1 ? key.toUpperCase() : key);
  out.push(display);
  return out;
}

/** Format a shortcut spec into display keycaps for the current platform. */
export function formatShortcut(
  spec: string,
  isMac: boolean,
  sequenceSeparator?: string,
): string[] {
  const parsed = parseShortcut(spec);
  if (parsed.strokes.length === 1) {
    return formatStrokeTokens(parsed.strokes[0]!, isMac);
  }
  const first = formatStrokeTokens(parsed.strokes[0]!, isMac);
  const second = formatStrokeTokens(parsed.strokes[1]!, isMac);
  return sequenceSeparator
    ? [...first, sequenceSeparator, ...second]
    : [...first, ...second];
}

function strokeToAria(stroke: KeyStroke, modVariant: "Control" | "Meta"): string {
  const { modifiers, key } = stroke;
  const parts: string[] = [];
  if (modifiers.mod) parts.push(modVariant);
  if (modifiers.ctrl) parts.push("Control");
  if (modifiers.alt) parts.push("Alt");
  if (modifiers.shift) parts.push("Shift");
  if (modifiers.meta) parts.push("Meta");
  const ariaKey =
    key === " "
      ? "Space"
      : key.length === 1
        ? key.toUpperCase()
        : key[0]!.toUpperCase() + key.slice(1);
  parts.push(ariaKey);
  return parts.join("+");
}

/** Convert a shortcut spec to a WAI-ARIA `aria-keyshortcuts` attribute value. */
export function toAriaKeyShortcuts(spec: string): string {
  const parsed = parseShortcut(spec);
  const usesMod = parsed.strokes.some((s) => s.modifiers.mod);
  if (!usesMod) {
    return parsed.strokes.map((s) => strokeToAria(s, "Control")).join(" ");
  }
  const win = parsed.strokes.map((s) => strokeToAria(s, "Control")).join(" ");
  const mac = parsed.strokes.map((s) => strokeToAria(s, "Meta")).join(" ");
  return `${win} ${mac}`;
}
