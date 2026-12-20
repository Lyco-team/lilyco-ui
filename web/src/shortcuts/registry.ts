import { useEffect, useSyncExternalStore } from "react";
import { parseShortcut } from "./parse";

export interface ShortcutEntry {
  id: string;
  shortcut: string;
  label: string;
  group?: string;
}

/** Scoped registry for discoverable keyboard shortcuts (used by ShortcutHelpDialog). */
export function createShortcutRegistry(initial: readonly ShortcutEntry[] = []) {
  const entries = new Map<string, ShortcutEntry>();
  const listeners = new Set<() => void>();
  let snapshot: readonly ShortcutEntry[] = [];

  function publish() {
    snapshot = Object.freeze(Array.from(entries.values()));
    listeners.forEach((notify) => notify());
  }

  function register(entry: ShortcutEntry) {
    const id = entry.id;
    if (!id.trim() || id !== id.trim() || entries.has(id)) {
      throw new Error(`Invalid or duplicate shortcut ID: "${id}"`);
    }
    parseShortcut(entry.shortcut);
    entries.set(id, entry);
    publish();
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      entries.delete(id);
      publish();
    };
  }

  initial.forEach(register);

  const getSnapshot = () => snapshot;
  function subscribe(notify: () => void) {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  }

  function useRegisteredShortcuts(): readonly ShortcutEntry[] {
    return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  }

  function useRegisterShortcut(entry: ShortcutEntry | null) {
    useEffect(() => (entry ? register(entry) : undefined), [entry]);
  }

  return {
    register,
    getSnapshot,
    subscribe,
    useRegisteredShortcuts,
    useRegisterShortcut,
  };
}
