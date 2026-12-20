import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { LiveRegion, useAnnouncer, type LivePoliteness } from "../a11y/LiveRegion";
import { usePreferences } from "../preferences";
import { uiMessages, type UiLocale, type UiMessages } from "./messages.generated";
import {
  createTranslator,
  type MessageParams,
  type UiMessageKey,
} from "./translator";

// Props/context interface for app-level i18n, theme, and live-region state.
export interface LilycoContextValue {
  language: UiLocale;
  mode: "light" | "dark";
  locale: UiLocale | "auto";
  theme: "light" | "dark" | "auto";
  messages: UiMessages;
  t: (key: UiMessageKey, params?: MessageParams) => string;
  chooseLanguage: (value: string) => void;
  chooseMode: (value: string) => void;
  resetPreferences: () => void;
  announce: (message: string, politeness?: LivePoliteness) => void;
}

const LilycoContext = createContext<LilycoContextValue | null>(null);

export interface LilycoProviderProps {
  children: ReactNode;
  /** Optional controlled locale override. */
  locale?: UiLocale;
  /** Optional controlled color mode override. */
  mode?: "light" | "dark";
  /** Disable built-in live region if host renders its own `<LiveRegion />`. */
  renderLiveRegion?: boolean;
}

/**
 * Root provider unifying TOML-backed i18n, system-following preferences,
 * and an accessible screen-reader live region.
 */
export function LilycoProvider({
  children,
  locale: forcedLocale,
  mode: forcedMode,
  renderLiveRegion = true,
}: LilycoProviderProps) {
  const prefs = usePreferences();
  const announcer = useAnnouncer();
  const language: UiLocale = forcedLocale ?? prefs.language;
  const mode: "light" | "dark" = forcedMode ?? prefs.mode;
  const messages = uiMessages[language];

  const t = useMemo(() => createTranslator(uiMessages, language), [language]);

  const chooseLanguage = useCallback(
    (value: string) => {
      prefs.chooseLanguage(value);
      const next: UiLocale =
        value === "zh" || value === "en" ? value : prefs.language;
      announcer.announce(uiMessages[next].a11y.languageChanged, "polite");
    },
    [prefs, announcer],
  );

  const chooseMode = useCallback(
    (value: string) => {
      prefs.chooseMode(value);
      const nextModeLabel =
        value === "dark"
          ? messages.preferences.dark
          : value === "light"
            ? messages.preferences.light
            : messages.preferences.auto;
      announcer.announce(
        t("a11y.themeChanged", { mode: nextModeLabel }),
        "polite",
      );
    },
    [prefs, announcer, messages, t],
  );

  const value = useMemo<LilycoContextValue>(
    () => ({
      language,
      mode,
      locale: prefs.locale,
      theme: prefs.theme,
      messages,
      t,
      chooseLanguage,
      chooseMode,
      resetPreferences: prefs.reset,
      announce: announcer.announce,
    }),
    [
      language,
      mode,
      prefs.locale,
      prefs.theme,
      prefs.reset,
      messages,
      t,
      chooseLanguage,
      chooseMode,
      announcer.announce,
    ],
  );

  return (
    <LilycoContext.Provider value={value}>
      {children}
      {renderLiveRegion && (
        <LiveRegion polite={announcer.polite} assertive={announcer.assertive} />
      )}
    </LilycoContext.Provider>
  );
}

/** Returns `LilycoContextValue` when inside `<LilycoProvider>`, otherwise `null`. */
export function useOptionalLilyco(): LilycoContextValue | null {
  return useContext(LilycoContext);
}

/** Returns app-level i18n, theme preferences, and screen-reader announcer. */
export function useLilyco(): LilycoContextValue {
  const ctx = useContext(LilycoContext);
  if (!ctx) {
    throw new Error("useLilyco must be used inside <LilycoProvider>");
  }
  return ctx;
}

/** Convenience hook returning `{ language, messages, t }` with graceful fallback outside provider. */
export function useI18n(fallbackLocale: UiLocale = "en") {
  const ctx = useOptionalLilyco();
  const language = ctx?.language ?? fallbackLocale;
  const messages = ctx?.messages ?? uiMessages[language];
  const t = useMemo(
    () => ctx?.t ?? createTranslator(uiMessages, language),
    [ctx?.t, language],
  );
  return { language, messages, t };
}
