import { useCallback, useEffect, useState } from "react";
import { uiMessages } from "./i18n/messages.generated";

type Language = "zh" | "en";
type Mode = "light" | "dark";
type LanguageChoice = Language | "auto";
type ModeChoice = Mode | "auto";

function read(key: string) {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  } // Embedded browsers may block storage.
}
function save(key: string, value: string) {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(key, value);
  } catch {
    return false;
  }
  return true;
}
function languageChoice(value: string | null): LanguageChoice {
  return value === "zh" || value === "en" ? value : "auto";
}
function modeChoice(value: string | null): ModeChoice {
  return value === "light" || value === "dark" ? value : "auto";
}
function hostLanguage(): Language {
  if (typeof navigator === "undefined") return "en";
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}
function prefersDark(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function usePreferences() {
  const [locale, setLocale] = useState(() =>
    languageChoice(read("lyco.language")),
  );
  const [theme, setTheme] = useState(() => modeChoice(read("lyco.mode")));
  const [host, setHost] = useState(hostLanguage);
  const [dark, setDark] = useState(prefersDark);
  const language = locale === "auto" ? host : locale;
  const mode = theme === "auto" ? (dark ? "dark" : "light") : theme;

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      setHost(hostLanguage());
      setDark(media.matches);
    };
    sync();
    window.addEventListener("languagechange", sync);
    media.addEventListener("change", sync);
    return () => {
      window.removeEventListener("languagechange", sync);
      media.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = language === "zh" ? "zh-CN" : "en";
    return () => {
      root.lang = previous;
    };
  }, [language]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const previousMode = root.getAttribute("data-mode");
    if (theme === "auto") {
      root.removeAttribute("data-mode");
    } else {
      root.setAttribute("data-mode", theme);
    }
    return () => {
      if (previousMode === null) root.removeAttribute("data-mode");
      else root.setAttribute("data-mode", previousMode);
    };
  }, [theme]);

  const chooseLanguage = useCallback((value: string) => {
    const next = languageChoice(value);
    setLocale(next);
    save("lyco.language", next);
  }, []);

  const chooseMode = useCallback((value: string) => {
    const next = modeChoice(value);
    setTheme(next);
    save("lyco.mode", next);
  }, []);

  const reset = useCallback(() => {
    setLocale("auto");
    setTheme("auto");
    save("lyco.language", "auto");
    save("lyco.mode", "auto");
  }, []);

  return {
    language,
    mode,
    locale,
    theme,
    chooseLanguage,
    chooseMode,
    reset,
  };
}

// Labels DTO sourced from locales/ui.toml; >4 fields due to full locale + theme select options.
export type PreferenceLabels = {
  language: string;
  theme: string;
  auto: string;
  dark: string;
  light: string;
  zh: string;
  en: string;
};

export const preferenceLabels: Record<Language, PreferenceLabels> = {
  zh: uiMessages.zh.preferences,
  en: uiMessages.en.preferences,
};

export function Preferences({
  state,
  labels,
}: {
  state: ReturnType<typeof usePreferences>;
  labels?: PreferenceLabels;
}) {
  const copy = labels ?? preferenceLabels[state.language];
  return (
    <div className="lyco-preferences">
      <select
        aria-label={copy.language}
        value={state.locale}
        onChange={(e) => state.chooseLanguage(e.target.value)}
      >
        <option value="auto">
          {copy.language} · {copy.auto}
        </option>
        <option lang="zh-CN" value="zh">
          {copy.zh}
        </option>
        <option lang="en" value="en">
          {copy.en}
        </option>
      </select>
      <select
        aria-label={copy.theme}
        value={state.theme}
        onChange={(e) => state.chooseMode(e.target.value)}
      >
        <option value="auto">
          {copy.theme} · {copy.auto}
        </option>
        <option value="light">{copy.light}</option>
        <option value="dark">{copy.dark}</option>
      </select>
    </div>
  );
}
