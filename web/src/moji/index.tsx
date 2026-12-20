import type {
  AnchorHTMLAttributes,
  ComponentType,
  HTMLAttributes,
  ReactNode,
  Ref,
} from "react";
import { useOptionalLilyco } from "../i18n/provider";

/**
 * Moji content primitives.
 *
 * Neutral, reading-first building blocks extracted from moji.lilyco42.top.
 * Pair with `@lyco-team/lilyco-ui/moji.css` (plain CSS, no Tailwind needed).
 */

type IconType = ComponentType<{
  size?: number | string;
  strokeWidth?: number | string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type MojiShellProps = HTMLAttributes<HTMLDivElement> & {
  /** Resolved colour mode. Defaults to dark. */
  mode?: "dark" | "light";
  /** Column width: `reading` (768 px, default) or `wide` (1040 px). */
  width?: "reading" | "wide";
};

/** Scopes the Moji tokens and centres a single content column. */
export function MojiShell({
  mode = "dark",
  width = "reading",
  className,
  children,
  ...rest
}: MojiShellProps) {
  return (
    <div
      {...rest}
      data-lilyco-theme="moji"
      data-mode={mode}
      className={cx("moji-shell", className)}
    >
      <div className={cx("moji-column", width === "wide" && "moji-column-wide")}>
        {children}
      </div>
    </div>
  );
}

export type MojiTopbarProps = HTMLAttributes<HTMLElement> & {
  brand: ReactNode;
  actions?: ReactNode;
};

/** Brand on the left, quiet chips or links on the right. */
export function MojiTopbar({
  brand,
  actions,
  className,
  ...rest
}: MojiTopbarProps) {
  return (
    <header {...rest} className={cx("moji-topbar", className)}>
      <div className="moji-brand">{brand}</div>
      {actions && <div className="moji-topbar-actions">{actions}</div>}
    </header>
  );
}

export type MojiChipProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Emphasised chip uses a solid outline. */
  active?: boolean;
};

/** Small pill used for status, filters or secondary links. */
export function MojiChip({ active, className, ...rest }: MojiChipProps) {
  const Tag = rest.href ? "a" : "span";
  return (
    <Tag
      {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      aria-current={active && rest.href ? "page" : rest["aria-current"]}
      className={cx("moji-chip", active && "moji-chip-active", className)}
    />
  );
}

export type MojiButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost";
  icon?: IconType;
};

/** Link styled as a pill button. Primary is solid text colour on canvas. */
export function MojiButton({
  variant = "primary",
  icon: Icon,
  className,
  children,
  ...rest
}: MojiButtonProps) {
  return (
    <a
      {...rest}
      className={cx("moji-button", `moji-button-${variant}`, className)}
    >
      {Icon && <Icon size={18} strokeWidth={1.75} aria-hidden />}
      <span>{children}</span>
    </a>
  );
}

export type MojiSearchProps = {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder: string;
  /** Accessible name; defaults to the placeholder. */
  label?: string;
  clearLabel?: string;
  inputRef?: Ref<HTMLInputElement>;
  icon?: IconType;
  className?: string;
  id?: string;
};

/** 26 px capsule search field. Escape clears; IME composition is respected. */
export function MojiSearch({
  value,
  onChange,
  onClear,
  placeholder,
  label,
  clearLabel,
  inputRef,
  icon: Icon,
  className,
  id,
}: MojiSearchProps) {
  const ctx = useOptionalLilyco();
  const resolvedClearLabel =
    clearLabel ?? ctx?.messages.a11y.clearSearch ?? "Clear";
  return (
    <div className={cx("moji-search", className)} role="search">
      {Icon && (
        <span className="moji-search-icon">
          <Icon size={18} strokeWidth={1.75} aria-hidden />
        </span>
      )}
      <input
        id={id}
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        value={value}
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !e.nativeEvent.isComposing && value) {
            e.preventDefault();
            onClear ? onClear() : onChange("");
          }
        }}
      />
      {value && (
        <button
          type="button"
          className="moji-search-clear"
          aria-label={resolvedClearLabel}
          onClick={() => (onClear ? onClear() : onChange(""))}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

export type MojiSectionProps = HTMLAttributes<HTMLElement> & {
  title: ReactNode;
  /** id placed on the heading so it can be focused/jumped to. */
  headingId?: string;
  action?: ReactNode;
};

/** Section with a 16 px semibold heading and optional trailing action. */
export function MojiSection({
  title,
  headingId,
  action,
  className,
  children,
  ...rest
}: MojiSectionProps) {
  return (
    <section
      {...rest}
      aria-labelledby={headingId}
      className={cx("moji-section", className)}
    >
      <div className="moji-section-head">
        <h2 id={headingId} tabIndex={headingId ? -1 : undefined}>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export type MojiListProps = HTMLAttributes<HTMLUListElement> & {
  /** `rows` (default) stacks; `grid` uses two columns from 640 px. */
  layout?: "rows" | "grid";
};

export function MojiList({
  layout = "rows",
  className,
  ...rest
}: MojiListProps) {
  return (
    <ul
      {...rest}
      className={cx("moji-list", layout === "grid" && "moji-list-grid", className)}
    />
  );
}

export type MojiRowProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  /** Muted trailing text, e.g. a host name. */
  meta?: ReactNode;
  icon?: IconType;
  /** Shows an outward arrow instead of a chevron. */
  external?: boolean;
};

/** A whole-row link: icon, title, one line of description, quiet meta. */
export function MojiRow({
  title,
  description,
  meta,
  icon: Icon,
  external,
  className,
  ...rest
}: MojiRowProps) {
  return (
    <li className="moji-list-item">
      <a {...rest} className={cx("moji-row", className)}>
        {Icon && (
          <span className="moji-row-icon">
            <Icon size={20} strokeWidth={1.6} aria-hidden />
          </span>
        )}
        <span className="moji-row-body">
          <span className="moji-row-title">{title}</span>
          {description && <span className="moji-row-desc">{description}</span>}
        </span>
        {meta && <span className="moji-row-meta">{meta}</span>}
        <span className="moji-row-go" aria-hidden="true">
          {external ? "↗" : "›"}
        </span>
      </a>
    </li>
  );
}
