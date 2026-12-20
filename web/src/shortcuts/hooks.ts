import { useEffect, useRef, useState } from "react";
import {
  hasBlockingModal,
  isEditableTarget,
  matchesStroke,
  parseShortcut,
  type ParsedShortcut,
} from "./parse";

// Options DTO for shortcut listeners (>4 fields due to explicit guard flags).
export interface ShortcutOptions {
  enabled?: boolean;
  allowInInput?: boolean;
  allowInModal?: boolean;
  allowInsideSelector?: string;
  preventDefault?: boolean;
  sequenceTimeoutMs?: number;
}

export interface ShortcutBinding {
  shortcut: string;
  run: () => void;
  options?: ShortcutOptions;
}

/** SSR-safe platform check for rendering `⌘` vs `Ctrl` keycaps. */
export function useIsMac(): boolean {
  const [mac, setMac] = useState(false);
  useEffect(() => {
    if (typeof navigator === "undefined") return;
    setMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform));
  }, []);
  return mac;
}

interface CompiledBinding {
  parsed: ParsedShortcut;
  run: () => void;
  options: ShortcutOptions;
}

function shouldSkipTarget(
  event: KeyboardEvent,
  options: ShortcutOptions,
): boolean {
  if (!options.allowInInput) {
    if (isEditableTarget(event.target, options.allowInsideSelector)) return true;
  }
  if (!options.allowInModal) {
    if (hasBlockingModal(options.allowInsideSelector)) return true;
  }
  return false;
}

/**
 * Bind one or more keyboard shortcuts (chords and 2-key sequences) with
 * IME composition safety, editable-field guards, and modal isolation.
 */
export function useShortcuts(
  bindings: readonly ShortcutBinding[],
  sharedOptions: ShortcutOptions = {},
) {
  const latestRef = useRef({ bindings, sharedOptions });
  latestRef.current = { bindings, sharedOptions };

  const enabled = sharedOptions.enabled ?? true;
  const timeoutMs = sharedOptions.sequenceTimeoutMs ?? 800;

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    let pendingKey: string | null = null;
    let pendingTimer: number | null = null;

    function clearPending() {
      pendingKey = null;
      if (pendingTimer !== null) {
        window.clearTimeout(pendingTimer);
        pendingTimer = null;
      }
    }

    function compile(): CompiledBinding[] {
      const { bindings: current, sharedOptions: base } = latestRef.current;
      const out: CompiledBinding[] = [];
      for (const item of current) {
        const merged = { ...base, ...item.options };
        if (merged.enabled === false) continue;
        out.push({
          parsed: parseShortcut(item.shortcut),
          run: item.run,
          options: merged,
        });
      }
      return out;
    }

    function onKeyDown(event: KeyboardEvent) {
      const active = compile();
      if (!active.length) return;

      // 1. Complete a pending 2-key sequence if one is active.
      if (pendingKey !== null) {
        for (const item of active) {
          if (item.parsed.strokes.length !== 2) continue;
          if (item.parsed.strokes[0]!.key !== pendingKey) continue;
          if (shouldSkipTarget(event, item.options)) continue;
          if (!matchesStroke(event, item.parsed.strokes[1]!)) continue;
          clearPending();
          if (item.options.preventDefault !== false) event.preventDefault();
          item.run();
          return;
        }
        clearPending();
      }

      // 2. Match single-stroke chords first.
      for (const item of active) {
        if (item.parsed.strokes.length !== 1) continue;
        if (shouldSkipTarget(event, item.options)) continue;
        if (!matchesStroke(event, item.parsed.strokes[0]!)) continue;
        if (item.options.preventDefault !== false) event.preventDefault();
        item.run();
        return;
      }

      // 3. Start a 2-key sequence if first stroke matches.
      for (const item of active) {
        if (item.parsed.strokes.length !== 2) continue;
        if (shouldSkipTarget(event, item.options)) continue;
        if (!matchesStroke(event, item.parsed.strokes[0]!)) continue;
        pendingKey = item.parsed.strokes[0]!.key;
        pendingTimer = window.setTimeout(clearPending, timeoutMs);
        return;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearPending();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enabled, timeoutMs]);
}

/** Bind a single keyboard shortcut with IME, input, and modal safety guards. */
export function useShortcut(
  shortcut: string,
  run: () => void,
  options: ShortcutOptions = {},
) {
  useShortcuts([{ shortcut, run, options }], {
    enabled: options.enabled,
    sequenceTimeoutMs: options.sequenceTimeoutMs,
  });
}
