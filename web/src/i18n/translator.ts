import { uiMessages, type UiLocale, type UiMessages } from "./messages.generated";

export type { UiLocale, UiMessages };
export type MessageParams = Record<string, string | number>;

type NestedKeyOf<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends Record<string, unknown>
      ? `${K}.${NestedKeyOf<T[K]>}`
      : never;
}[keyof T & string];

export type UiMessageKey = NestedKeyOf<UiMessages>;

/** Replace `{name}` placeholders in a translated string without `any` or unsafe eval. */
export function formatMessage(
  template: string,
  params?: MessageParams,
): string {
  if (!params) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (token, name: string) => {
    if (Object.prototype.hasOwnProperty.call(params, name)) {
      return String(params[name]);
    }
    return token;
  });
}

function resolvePath(source: Record<string, unknown>, path: string): string | null {
  let cursor: unknown = source;
  for (const part of path.split(".")) {
    if (!cursor || typeof cursor !== "object") return null;
    cursor = (cursor as Record<string, unknown>)[part];
  }
  return typeof cursor === "string" ? cursor : null;
}

/** Create a strictly-typed translator over a nested bilingual dictionary. */
export function createTranslator<
  TDict extends Record<UiLocale, Record<string, unknown>>,
>(dict: TDict, locale: UiLocale) {
  const primary = dict[locale];
  const fallback = dict.en;
  return function translate(
    key: NestedKeyOf<TDict[UiLocale]>,
    params?: MessageParams,
  ): string {
    const raw =
      resolvePath(primary, key) ?? resolvePath(fallback, key) ?? key;
    return formatMessage(raw, params);
  };
}

export function getUiMessages(locale: UiLocale): UiMessages {
  return uiMessages[locale];
}
