import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Command } from "cmdk";
import { CornerDownLeft, Search, X } from "lucide-react";

export interface ClarityCommand {
  id: string;
  label: string;
  group?: string;
  keywords?: string[];
  hint?: string;
  icon?: ReactNode;
  disabled?: boolean;
  run: () => void;
}

export const commandLabels = {
  zh: {
    search: "搜索页面或执行命令",
    empty: "没有匹配的命令",
    recent: "最近使用",
    navigate: "选择",
    run: "执行",
    close: "关闭",
  },
  en: {
    search: "Search pages or run a command",
    empty: "No matching commands",
    recent: "Recently used",
    navigate: "Navigate",
    run: "Run",
    close: "Close",
  },
};
export type CommandLabels = typeof commandLabels.en;
type Mode = "light" | "dark";

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="lc-key">{children}</kbd>;
}

export function useCommandShortcut(toggle: () => void, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    function key(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.keyCode === 229 ||
        event.altKey ||
        event.shiftKey ||
        event.metaKey === event.ctrlKey ||
        event.key.toLowerCase() !== "k"
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
        ) &&
        !event.target.closest(".lc-dialog")
      )
        return;
      if (
        document.querySelector(
          'dialog[open]:not(.lc-dialog), [role="dialog"][aria-modal="true"]:not(.lc-dialog)',
        )
      )
        return;
      event.preventDefault();
      toggle();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [toggle, enabled]);
}

interface MenuProps {
  commands: readonly ClarityCommand[];
  labels: CommandLabels;
  mode?: Mode;
  /** Optional app/account-specific key. Only recent command IDs are saved. */
  historyKey?: string;
}

function recentIds(key?: string): string[] {
  if (!key) return [];
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(data)
      ? [
          ...new Set(data.filter((id): id is string => typeof id === "string")),
        ].slice(0, 3)
      : [];
  } catch {
    return [];
  }
}

function Menu({
  commands,
  labels,
  mode,
  historyKey,
  onDismiss,
}: MenuProps & { onDismiss?: () => void }) {
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    setRecent(recentIds(historyKey));
  }, [historyKey]);
  const groups = new Map<string, string[]>();
  const items = new Map(commands.map((item) => [item.id, item]));
  const pinned = recent.filter(
    (id) => items.has(id) && !items.get(id)?.disabled,
  );
  for (const item of commands) {
    if (pinned.includes(item.id)) continue;
    const name = item.group ?? "";
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push(item.id);
  }
  function select(item: ClarityCommand) {
    if (item.disabled) return;
    if (historyKey) {
      const next = [
        item.id,
        ...recentIds(historyKey).filter((id) => id !== item.id),
      ].slice(0, 3);
      setRecent(next);
      try {
        localStorage.setItem(historyKey, JSON.stringify(next));
      } catch {
        /* restricted storage */
      }
    }
    onDismiss?.();
    item.run();
  }
  function render(id: string) {
    const item = items.get(id)!;
    return (
      <Command.Item
        key={id}
        value={id}
        keywords={[item.label, ...(item.keywords ?? [])]}
        disabled={item.disabled}
        onSelect={() => select(item)}
      >
        {item.icon && (
          <span className="lc-icon" aria-hidden>
            {item.icon}
          </span>
        )}
        <span className="lc-label">{item.label}</span>
        {item.hint && <small>{item.hint}</small>}
        <CornerDownLeft className="lc-return" size={15} aria-hidden />
      </Command.Item>
    );
  }
  return (
    <Command
      label={labels.search}
      loop
      vimBindings={false}
      className="lc-menu"
      data-mode={mode}
    >
      <div className="lc-input">
        <Search aria-hidden size={18} />
        <Command.Input autoFocus={!!onDismiss} placeholder={labels.search} />
        {onDismiss && (
          <button type="button" aria-label={labels.close} onClick={onDismiss}>
            <X size={17} aria-hidden />
          </button>
        )}
      </div>
      <Command.List label={labels.search}>
        <Command.Empty>{labels.empty}</Command.Empty>
        {!!pinned.length && (
          <Command.Group heading={labels.recent} value="recent">
            {pinned.map(render)}
          </Command.Group>
        )}
        {[...groups].map(([name, ids]) => (
          <Command.Group
            key={name}
            heading={name || undefined}
            value={"section:" + name}
          >
            {ids.map(render)}
          </Command.Group>
        ))}
      </Command.List>
      <div className="lc-footer">
        <span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> {labels.navigate}
        </span>
        <span>
          <Kbd>↵</Kbd> {labels.run}
        </span>
        {onDismiss && (
          <span>
            <Kbd>Esc</Kbd> {labels.close}
          </span>
        )}
      </div>
    </Command>
  );
}

export function CommandMenu(props: MenuProps) {
  return <Menu key={props.historyKey} {...props} />;
}

export interface CommandPaletteProps extends MenuProps {
  shortcut?: boolean;
  triggerLabel?: string;
}

export function CommandPalette({
  shortcut = true,
  triggerLabel,
  ...props
}: CommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  useCommandShortcut(() => setOpen((current) => !current), shortcut);
  useEffect(() => {
    const element = dialog.current!;
    if (!open) return;
    element.showModal();
    element.querySelector("input")?.focus();
    return () => element.close();
  }, [open]);
  function dismiss() {
    dialog.current?.close();
    setOpen(false);
  }
  const label = triggerLabel ?? props.labels.search;
  return (
    <>
      <button
        type="button"
        className="lc-trigger"
        data-mode={props.mode}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        aria-keyshortcuts={shortcut ? "Control+K Meta+K" : undefined}
      >
        <Search size={16} aria-hidden />
        <span>{label}</span>
        {shortcut && <Kbd>{mac ? "⌘ K" : "Ctrl K"}</Kbd>}
      </button>
      <dialog
        className="lc-dialog"
        ref={dialog}
        id={id}
        aria-label={props.labels.search}
        onCancel={dismiss}
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
      >
        {open && <Menu {...props} onDismiss={dismiss} />}
      </dialog>
    </>
  );
}

export function ClarityShell({
  sidebar,
  children,
  inspector,
  mode,
}: {
  sidebar: ReactNode;
  children: ReactNode;
  inspector?: ReactNode;
  mode: Mode;
}) {
  return (
    <div className="lc-shell" data-mode={mode}>
      <div className="lc-sidebar">{sidebar}</div>
      <main>{children}</main>
      {inspector && <aside>{inspector}</aside>}
    </div>
  );
}
export { createCommandRegistry } from "./registry";
