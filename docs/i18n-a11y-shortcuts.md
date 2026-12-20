# Lilyco UI — i18n, Accessibility (a11y) & Keyboard Shortcuts

## Goal

Provide first-class, zero-trust typed internationalization (TOML-externalized), WCAG-aligned accessibility primitives, and a composable keyboard shortcut engine across `@lyco-team/lilyco-ui`.

## Architecture & Why

1. **TOML-Externalized i18n (`web/locales/ui.toml` → `@lyco-team/lilyco-ui/i18n`)**
   - All built-in UI copy (`preferences`, `command`, `shortcuts`, `a11y`) is stored in `web/locales/ui.toml` instead of hardcoded constants.
   - `web/scripts/i18n-toml.mjs` validates at build time that `zh` and `en` share identical nested keys and non-empty strings, then emits `web/src/i18n/messages.generated.ts` so host apps incur zero runtime TOML parsing overhead while preserving full TypeScript key safety.
   - `<LilycoProvider>` unifies `usePreferences()` (SSR-safe system-following locale/theme + `resetPreferences()`), `t(key, params?)`, and a built-in `<LiveRegion />`.

2. **Accessibility Primitives (`@lyco-team/lilyco-ui/a11y`)**
   - `<SkipLink targetId="lc-main" />`: keyboard-first skip navigation link integrated into `ClarityShell` and exported standalone.
   - `<LiveRegion />` + `useAnnouncer()`: dual `aria-live="polite"` / `aria-live="assertive"` screen-reader announcer that clears and re-announces identical consecutive messages.
   - `focus.ts` (`getFocusableElements`, `trapFocusKeydown`, `restoreFocus`): reliable focus restoration for `CommandPalette` and `ShortcutHelpDialog`.
   - Touch target & contrast hardening: 44px minimum touch targets (`min-h-11 min-w-11`), `aria-hidden` on decorative icons, `aria-current="page"` on active `MojiChip` links, `@media (forced-colors: active)`, and `@media (prefers-reduced-motion: reduce)`.

3. **Keyboard Shortcut Engine (`@lyco-team/lilyco-ui/shortcuts`)**
   - Pure parser (`parseShortcut`, `matchesStroke`, `formatShortcut`, `toAriaKeyShortcuts`) supporting single chords (`"mod+k"`, `"mod+shift+p"`, `"?"`) and 2-key sequences (`"g h"`).
   - Zero-trust guards: ignores IME composition (`isComposing` / `keyCode === 229`), editable inputs, and blocking modal dialogs unless explicitly opted in.
   - `ClarityCommand.shortcut` automatically renders OS-aware `<Kbd>` pills (`⌘` vs `Ctrl`), sets `aria-keyshortcuts`, and binds shortcuts globally in `CommandPalette`.
   - `<ShortcutHelpDialog />` (`?` to toggle) displays grouped shortcuts with focus restoration and localized copy.

## Quick Usage

```tsx
import {
  LilycoProvider,
  ShortcutHelpDialog,
  useLilyco,
  useShortcut,
} from "@lyco-team/lilyco-ui";
import { CommandPalette, ClarityShell } from "@lyco-team/lilyco-ui/clarity";
import "@lyco-team/lilyco-ui/clarity.css";

function Workspace() {
  const { mode, chooseMode, language, chooseLanguage } = useLilyco();

  useShortcut("g t", () => chooseMode(mode === "dark" ? "light" : "dark"));

  const commands = [
    {
      id: "theme",
      label: language === "zh" ? "切换外观" : "Toggle theme",
      shortcut: "g t",
      run: () => chooseMode(mode === "dark" ? "light" : "dark"),
    },
    {
      id: "lang",
      label: language === "zh" ? "切换语言" : "Switch language",
      shortcut: "alt+l",
      run: () => chooseLanguage(language === "zh" ? "en" : "zh"),
    },
  ];

  return (
    <ClarityShell
      mode={mode}
      sidebar={
        <>
          <CommandPalette commands={commands} mode={mode} />
          <ShortcutHelpDialog
            mode={mode}
            shortcuts={commands.map((c) => ({
              id: c.id,
              label: c.label,
              shortcut: c.shortcut,
            }))}
          />
        </>
      }
    >
      <h1>Lilyco</h1>
    </ClarityShell>
  );
}

export function App() {
  return (
    <LilycoProvider>
      <Workspace />
    </LilycoProvider>
  );
}
```
