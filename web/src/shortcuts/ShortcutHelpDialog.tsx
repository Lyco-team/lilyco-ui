import { useEffect, useId, useRef, useState } from "react";
import { Keyboard, X } from "lucide-react";
import { restoreFocus } from "../a11y/focus";
import { useI18n } from "../i18n/provider";
import { useIsMac, useShortcut } from "./hooks";
import { formatShortcut, toAriaKeyShortcuts } from "./parse";
import type { ShortcutEntry } from "./registry";

// Component props DTO for ShortcutHelpDialog (>4 fields due to modal + i18n customization).
export interface ShortcutHelpDialogProps {
  shortcuts: readonly ShortcutEntry[];
  mode?: "light" | "dark";
  /** Bind `?` globally to toggle the shortcut cheat-sheet. Defaults to `true`. */
  bindHelpKey?: boolean;
  /** Render the trigger button alongside the modal. Defaults to `true`. */
  showTrigger?: boolean;
  title?: string;
}

/**
 * Accessible keyboard shortcut cheat-sheet dialog (`?` to toggle).
 * Groups shortcuts, renders OS-aware `<kbd>` badges, and restores focus on close.
 */
export function ShortcutHelpDialog({
  shortcuts,
  mode,
  bindHelpKey = true,
  showTrigger = true,
  title,
}: ShortcutHelpDialogProps) {
  const { messages } = useI18n();
  const isMac = useIsMac();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<Element | null>(null);
  const id = useId();
  const titleId = useId();
  const [open, setOpen] = useState(false);

  const heading = title ?? messages.shortcuts.title;

  const toggle = () => {
    setOpen((current) => {
      if (!current && typeof document !== "undefined") {
        previousFocusRef.current = document.activeElement;
      }
      return !current;
    });
  };

  useShortcut("?", toggle, {
    enabled: bindHelpKey,
    allowInsideSelector: ".lc-help-dialog",
  });

  useEffect(() => {
    const element = dialogRef.current;
    if (!element || !open) return;
    if (!element.open) element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, [open]);

  function dismiss() {
    dialogRef.current?.close();
    setOpen(false);
    restoreFocus(previousFocusRef.current);
  }

  const groups = new Map<string, ShortcutEntry[]>();
  for (const item of shortcuts) {
    const group = item.group ?? messages.shortcuts.generalGroup;
    const list = groups.get(group) ?? [];
    list.push(item);
    groups.set(group, list);
  }

  return (
    <>
      {showTrigger && (
        <button
          type="button"
          className="lc-trigger lc-help-trigger"
          data-mode={mode}
          onClick={toggle}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={id}
          aria-keyshortcuts={bindHelpKey ? toAriaKeyShortcuts("?") : undefined}
        >
          <Keyboard size={16} aria-hidden />
          <span>{messages.shortcuts.trigger}</span>
          {bindHelpKey && <kbd className="lc-key">?</kbd>}
        </button>
      )}
      <dialog
        ref={dialogRef}
        id={id}
        className="lc-dialog lc-help-dialog"
        data-mode={mode}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dismiss();
        }}
      >
        {open && (
          <div className="lc-menu lc-help-panel" data-mode={mode}>
            <div className="lc-help-header">
              <h2 id={titleId} className="lc-help-title">
                {heading}
              </h2>
              <button
                type="button"
                className="lc-help-close"
                aria-label={messages.shortcuts.close}
                onClick={dismiss}
              >
                <X size={17} aria-hidden />
              </button>
            </div>
            <div className="lc-help-body">
              {!shortcuts.length ? (
                <p className="lc-help-empty">{messages.shortcuts.empty}</p>
              ) : (
                [...groups].map(([groupName, items]) => (
                  <section key={groupName} className="lc-help-group">
                    <h3>{groupName}</h3>
                    <ul>
                      {items.map((item) => {
                        const tokens = formatShortcut(
                          item.shortcut,
                          isMac,
                          messages.shortcuts.then,
                        );
                        return (
                          <li key={item.id} className="lc-help-row">
                            <span>{item.label}</span>
                            <span className="lc-help-keys">
                              {tokens.map((token, index) =>
                                token === messages.shortcuts.then ? (
                                  <span key={index} className="lc-help-sep">
                                    {token}
                                  </span>
                                ) : (
                                  <kbd key={index} className="lc-key">
                                    {token}
                                  </kbd>
                                ),
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
