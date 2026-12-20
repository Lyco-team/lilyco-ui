import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Command } from "cmdk";
import { CornerDownLeft, Search, X } from "lucide-react";
import { restoreFocus } from "../a11y/focus";
import { SkipLink } from "../a11y/SkipLink";
import { uiMessages } from "../i18n/messages.generated";
import { useOptionalLilyco } from "../i18n/provider";
import { formatMessage } from "../i18n/translator";
import {
  formatShortcut,
  toAriaKeyShortcuts,
  useIsMac,
  useShortcut,
  useShortcuts,
  type ShortcutBinding,
} from "../shortcuts";

// Command item DTO (>4 fields due to label, grouping, search keywords, shortcut, and callback).
export interface ClarityCommand {
  id: string;
  label: string;
  group?: string;
  keywords?: string[];
  hint?: string;
  /** Optional executable shortcut spec (e.g. `"mod+shift+p"` or `"g h"`). */
  shortcut?: string;
  icon?: ReactNode;
  disabled?: boolean;
  run: () => void;
}

// Command palette labels DTO (>4 fields due to full search/nav/action copy).
export interface CommandLabels {
  search: string;
  empty: string;
  recent: string;
  navigate: string;
  run: string;
  close: string;
}

export const commandLabels: Record<"zh" | "en", CommandLabels> = {
  zh: {
    search: uiMessages.zh.command.search,
    empty: uiMessages.zh.command.empty,
    recent: uiMessages.zh.command.recent,
    navigate: uiMessages.zh.command.navigate,
    run: uiMessages.zh.command.run,
    close: uiMessages.zh.command.close,
  },
  en: {
    search: uiMessages.en.command.search,
    empty: uiMessages.en.command.empty,
    recent: uiMessages.en.command.recent,
    navigate: uiMessages.en.command.navigate,
    run: uiMessages.en.command.run,
    close: uiMessages.en.command.close,
  },
};
type Mode = "light" | "dark";

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="lc-key">{children}</kbd>;
}

export function useCommandShortcut(toggle: () => void, enabled = true) {
  useShortcut("mod+k", toggle, {
    enabled,
    allowInsideSelector: ".lc-dialog",
  });
}

// Menu props DTO (>4 fields due to commands, i18n labels, theme mode, and persistence key).
interface MenuProps {
  commands: readonly ClarityCommand[];
  labels?: CommandLabels;
  mode?: Mode;
  /** Optional app/account-specific key. Only recent command IDs are saved. */
  historyKey?: string;
}

function recentIds(key?: string): string[] {
  if (!key || typeof window === "undefined") return [];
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
  labels: providedLabels,
  mode,
  historyKey,
  onDismiss,
}: MenuProps & { onDismiss?: () => void }) {
  const ctx = useOptionalLilyco();
  const labels = providedLabels ?? ctx?.messages.command ?? commandLabels.en;
  const isMac = useIsMac();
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
    if (ctx) {
      ctx.announce(
        formatMessage(ctx.messages.command.executed, { label: item.label }),
        "polite",
      );
    }
    item.run();
  }
  function render(id: string) {
    const item = items.get(id)!;
    const shortcutTokens = item.shortcut
      ? formatShortcut(item.shortcut, isMac)
      : null;
    return (
      <Command.Item
        key={id}
        value={id}
        keywords={[item.label, ...(item.keywords ?? [])]}
        disabled={item.disabled}
        aria-keyshortcuts={
          item.shortcut ? toAriaKeyShortcuts(item.shortcut) : undefined
        }
        onSelect={() => select(item)}
      >
        {item.icon && (
          <span className="lc-icon" aria-hidden>
            {item.icon}
          </span>
        )}
        <span className="lc-label">{item.label}</span>
        {item.hint && <small>{item.hint}</small>}
        {shortcutTokens && (
          <span className="lc-shortcut" aria-hidden="true">
            {shortcutTokens.map((token, idx) => (
              <Kbd key={idx}>{token}</Kbd>
            ))}
          </span>
        )}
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
  /** Bind each command's `shortcut` spec globally. Defaults to `true`. */
  bindCommandShortcuts?: boolean;
  triggerLabel?: string;
}

export function CommandPalette({
  shortcut = true,
  bindCommandShortcuts = true,
  triggerLabel,
  ...props
}: CommandPaletteProps) {
  const ctx = useOptionalLilyco();
  const labels = props.labels ?? ctx?.messages.command ?? commandLabels.en;
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<Element | null>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const mac = useIsMac();

  function openPalette() {
    if (typeof document !== "undefined") {
      previousFocusRef.current = document.activeElement;
    }
    setOpen(true);
  }

  function dismiss() {
    dialog.current?.close();
    setOpen(false);
    restoreFocus(previousFocusRef.current);
  }

  useCommandShortcut(() => {
    setOpen((current) => {
      if (!current && typeof document !== "undefined") {
        previousFocusRef.current = document.activeElement;
      }
      return !current;
    });
  }, shortcut);

  const commandBindings = useMemo<ShortcutBinding[]>(
    () =>
      props.commands
        .filter((item): item is ClarityCommand & { shortcut: string } =>
          Boolean(item.shortcut && !item.disabled),
        )
        .map((item) => ({
          shortcut: item.shortcut,
          run: () => {
            if (ctx) {
              ctx.announce(
                formatMessage(ctx.messages.command.executed, {
                  label: item.label,
                }),
                "polite",
              );
            }
            item.run();
          },
        })),
    [props.commands, ctx],
  );

  useShortcuts(commandBindings, {
    enabled: bindCommandShortcuts && !open,
  });

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    if (!element.open) element.showModal();
    element.querySelector("input")?.focus();
    return () => {
      if (element.open) element.close();
    };
  }, [open]);

  const label = triggerLabel ?? labels.search;
  return (
    <>
      <button
        type="button"
        className="lc-trigger"
        data-mode={props.mode ?? ctx?.mode}
        onClick={openPalette}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        aria-keyshortcuts={shortcut ? toAriaKeyShortcuts("mod+k") : undefined}
      >
        <Search size={16} aria-hidden />
        <span>{label}</span>
        {shortcut && <Kbd>{mac ? "⌘ K" : "Ctrl K"}</Kbd>}
      </button>
      <dialog
        className="lc-dialog"
        ref={dialog}
        id={id}
        aria-label={labels.search}
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
      >
        {open && <Menu {...props} labels={labels} onDismiss={dismiss} />}
      </dialog>
    </>
  );
}

// Shell layout props DTO (>4 fields due to landmark labels and skip-link target).
export interface ClarityShellProps {
  sidebar: ReactNode;
  children: ReactNode;
  inspector?: ReactNode;
  mode: Mode;
  mainId?: string;
  sidebarLabel?: string;
  skipLabel?: string;
}

export function ClarityShell({
  sidebar,
  children,
  inspector,
  mode,
  mainId = "lc-main",
  sidebarLabel,
  skipLabel,
}: ClarityShellProps) {
  const ctx = useOptionalLilyco();
  const navLabel =
    sidebarLabel ?? ctx?.messages.a11y.sidebarNav ?? uiMessages.en.a11y.sidebarNav;
  return (
    <div className="lc-shell" data-mode={mode}>
      <SkipLink targetId={mainId} label={skipLabel} />
      <nav className="lc-sidebar" aria-label={navLabel}>
        {sidebar}
      </nav>
      <main id={mainId} tabIndex={-1}>
        {children}
      </main>
      {inspector && <aside>{inspector}</aside>}
    </div>
  );
}

export { createCommandRegistry } from "./registry";
