import {
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ComponentType,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { restoreFocus, trapFocusKeydown } from "../a11y/focus";
import { SkipLink } from "../a11y/SkipLink";
import { uiMessages } from "../i18n/messages.generated";
import { useOptionalLilyco } from "../i18n/provider";

/**
 * Google AI Studio (/apps) inspired workspace shell & gallery primitives.
 * Pair with `@lyco-team/lilyco-ui/studio.css`.
 */

type IconType = ComponentType<{
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export type StudioShellProps = HTMLAttributes<HTMLDivElement> & {
  /** Resolved colour mode. Omit to follow system light-dark() automatically. */
  mode?: "light" | "dark";
  /** Text direction (`ltr` / `rtl`). */
  dir?: "ltr" | "rtl" | "auto";
  /** Brand logo/link shown in the navigation rail and mobile drawer header. */
  brand?: ReactNode;
  /** Navigation groups rendered inside the left rail and mobile drawer. */
  rail?: ReactNode;
  /** Footer slot pinned to the bottom of the navigation rail/drawer. */
  railFooter?: ReactNode;
  /** Leading slot in the sticky topbar (title / breadcrumb). */
  topbarTitle?: ReactNode;
  /** Trailing slot in the sticky topbar (CommandPalette, theme/locale controls). */
  topbarActions?: ReactNode;
  /** Main content column max-width preset. */
  width?: "narrow" | "default" | "full";
  /** Main landmark id targeted by SkipLink. */
  mainId?: string;
  /** Accessible name for the primary navigation landmark. */
  navLabel?: string;
  /** Custom label for SkipLink. */
  skipLabel?: string;
  /** Allow desktop rail collapse toggle. Defaults to `true`. */
  collapsibleRail?: boolean;
  /** Initial collapsed state on desktop. */
  defaultCollapsed?: boolean;
  /** Controlled mobile drawer open state. */
  drawerOpen?: boolean;
  /** Controlled mobile drawer state callback. */
  onDrawerOpenChange?: (open: boolean) => void;
};

/**
 * Full-height Studio workspace shell with collapsible desktop rail,
 * focus-trapped mobile drawer, elevated workspace sheet, sticky topbar,
 * and automatic SkipLink landmark.
 */
export function StudioShell({
  mode,
  dir,
  brand,
  rail,
  railFooter,
  topbarTitle,
  topbarActions,
  width = "default",
  mainId = "studio-main",
  navLabel,
  skipLabel,
  collapsibleRail = true,
  defaultCollapsed = false,
  drawerOpen: controlledDrawerOpen,
  onDrawerOpenChange,
  className,
  children,
  ...rest
}: StudioShellProps) {
  const ctx = useOptionalLilyco();
  const studioCopy = ctx?.messages.studio ?? uiMessages.en.studio;
  const resolvedMode = mode ?? ctx?.mode;
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [uncontrolledDrawer, setUncontrolledDrawer] = useState(false);
  const isDrawerOpen = controlledDrawerOpen ?? uncontrolledDrawer;
  const drawerPanelRef = useRef<HTMLElement>(null);
  const triggerFocusRef = useRef<Element | null>(null);

  const setDrawerOpen = (next: boolean) => {
    if (next && typeof document !== "undefined") {
      triggerFocusRef.current = document.activeElement;
    }
    if (controlledDrawerOpen === undefined) {
      setUncontrolledDrawer(next);
    }
    onDrawerOpenChange?.(next);
    if (!next) {
      restoreFocus(triggerFocusRef.current);
    }
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    const panel = drawerPanelRef.current;
    if (panel) {
      const focusTarget = panel.querySelector<HTMLElement>(
        "button, a[href], input, [tabindex]:not([tabindex='-1'])",
      );
      focusTarget?.focus();
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false);
        return;
      }
      if (panel) {
        trapFocusKeydown(event, panel);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen]);

  const hasRail = Boolean(rail || brand || railFooter);
  const resolvedNavLabel = navLabel ?? studioCopy.primaryNav;

  return (
    <div
      {...rest}
      data-lilyco-theme="studio"
      data-mode={resolvedMode}
      data-has-rail={hasRail ? "true" : "false"}
      data-rail-collapsed={collapsed ? "true" : "false"}
      dir={dir}
      className={cx("lyco-studio-shell", className)}
    >
      <SkipLink targetId={mainId} label={skipLabel} />

      {hasRail && (
        <aside className="lyco-studio-rail" aria-label={resolvedNavLabel}>
          <div className="lyco-studio-rail-head">
            {!collapsed && brand}
            {collapsibleRail && (
              <button
                type="button"
                className="lyco-studio-icon-btn"
                aria-label={
                  collapsed ? studioCopy.expandRail : studioCopy.collapseRail
                }
                aria-expanded={!collapsed}
                title={
                  collapsed ? studioCopy.expandRail : studioCopy.collapseRail
                }
                onClick={() => setCollapsed((v) => !v)}
              >
                {collapsed ? (
                  <PanelLeftOpen size={18} aria-hidden />
                ) : (
                  <PanelLeftClose size={18} aria-hidden />
                )}
              </button>
            )}
          </div>
          {rail && (
            <nav className="lyco-studio-rail-body" aria-label={resolvedNavLabel}>
              {rail}
            </nav>
          )}
          {railFooter && !collapsed && (
            <div className="lyco-studio-rail-foot">{railFooter}</div>
          )}
        </aside>
      )}

      {hasRail && isDrawerOpen && (
        <div
          className="lyco-studio-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside
            ref={drawerPanelRef}
            className="lyco-studio-drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={resolvedNavLabel}
          >
            <div className="lyco-studio-rail-head">
              {brand}
              <button
                type="button"
                className="lyco-studio-icon-btn"
                aria-label={studioCopy.closeNav}
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} aria-hidden />
              </button>
            </div>
            {rail && (
              <nav
                className="lyco-studio-rail-body"
                aria-label={resolvedNavLabel}
              >
                {rail}
              </nav>
            )}
            {railFooter && (
              <div className="lyco-studio-rail-foot">{railFooter}</div>
            )}
          </aside>
        </div>
      )}

      <div className="lyco-studio-workspace">
        {(topbarTitle || topbarActions || hasRail) && (
          <header className="lyco-studio-topbar">
            <div className="lyco-studio-topbar-start">
              {hasRail && (
                <button
                  type="button"
                  className="lyco-studio-icon-btn lyco-studio-mobile-trigger"
                  aria-label={studioCopy.openNav}
                  aria-expanded={isDrawerOpen}
                  onClick={() => setDrawerOpen(true)}
                >
                  <Menu size={18} aria-hidden />
                </button>
              )}
              {typeof topbarTitle === "string" ? (
                <span className="lyco-studio-topbar-title">{topbarTitle}</span>
              ) : (
                topbarTitle
              )}
            </div>
            {topbarActions && (
              <div className="lyco-studio-topbar-end">{topbarActions}</div>
            )}
          </header>
        )}

        <main
          id={mainId}
          tabIndex={-1}
          data-width={width}
          className="lyco-studio-main"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export type StudioNavGroupProps = HTMLAttributes<HTMLDivElement> & {
  title?: ReactNode;
};

export function StudioNavGroup({
  title,
  className,
  children,
  ...rest
}: StudioNavGroupProps) {
  return (
    <div {...rest} className={cx("lyco-studio-nav-group", className)}>
      {title && <div className="lyco-studio-nav-heading">{title}</div>}
      {children}
    </div>
  );
}

export type StudioNavItemProps = {
  label: ReactNode;
  icon?: IconType;
  badge?: ReactNode;
  active?: boolean;
  external?: boolean;
  href?: string;
  onClick?: () => void;
  title?: string;
  className?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

export function StudioNavItem({
  label,
  icon: Icon,
  badge,
  active,
  external,
  href,
  onClick,
  title,
  className,
  target,
  rel,
  "aria-label": ariaLabel,
}: StudioNavItemProps) {
  const computedTitle =
    title ?? (typeof label === "string" ? label : undefined);
  const content = (
    <>
      {Icon && (
        <span className="lyco-studio-nav-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.75} aria-hidden />
        </span>
      )}
      <span className="lyco-studio-nav-label">{label}</span>
      {badge !== undefined && badge !== null && badge !== 0 && (
        <span className="lyco-studio-nav-badge">{badge}</span>
      )}
      {external && (
        <span className="lyco-studio-nav-ext" aria-hidden="true">
          ↗
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        title={computedTitle}
        aria-label={ariaLabel}
        aria-current={active ? "page" : undefined}
        data-active={active ? "true" : undefined}
        className={cx("lyco-studio-nav-item", className)}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      title={computedTitle}
      aria-label={ariaLabel}
      aria-current={active ? "page" : undefined}
      data-active={active ? "true" : undefined}
      className={cx("lyco-studio-nav-item", className)}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

export type StudioComposerProps = {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder: string;
  label?: string;
  clearLabel?: string;
  icon?: IconType;
  trailing?: ReactNode;
  inputRef?: Ref<HTMLInputElement>;
  className?: string;
  id?: string;
};

/** Elevated M3 capsule search / prompt bar modeled on AI Studio's /apps bar. */
export function StudioComposer({
  value,
  onChange,
  onClear,
  placeholder,
  label,
  clearLabel,
  icon: Icon,
  trailing,
  inputRef,
  className,
  id,
}: StudioComposerProps) {
  const ctx = useOptionalLilyco();
  const resolvedClear =
    clearLabel ?? ctx?.messages.studio.clearSearch ?? uiMessages.en.studio.clearSearch;

  return (
    <div className={cx("lyco-studio-composer", className)} role="search">
      {Icon && (
        <span className="lyco-studio-composer-icon" aria-hidden="true">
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
          className="lyco-studio-composer-clear"
          aria-label={resolvedClear}
          onClick={() => (onClear ? onClear() : onChange(""))}
        >
          <X size={16} aria-hidden />
        </button>
      )}
      {trailing}
    </div>
  );
}

export type StudioChipStripProps = HTMLAttributes<HTMLDivElement>;

export function StudioChipStrip({
  className,
  ...rest
}: StudioChipStripProps) {
  return <div {...rest} className={cx("lyco-studio-chips", className)} />;
}

export type StudioChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  icon?: IconType;
};

export function StudioChip({
  active,
  icon: Icon,
  className,
  children,
  ...rest
}: StudioChipProps) {
  return (
    <button
      type="button"
      {...rest}
      aria-pressed={active}
      data-active={active ? "true" : undefined}
      className={cx("lyco-studio-chip", className)}
    >
      {Icon && <Icon size={15} strokeWidth={1.75} aria-hidden />}
      <span>{children}</span>
    </button>
  );
}

export type StudioGalleryProps = HTMLAttributes<HTMLElement> & {
  title: ReactNode;
  headingId?: string;
  count?: number;
  action?: ReactNode;
  surface?: "container" | "plain";
  columns?: "auto" | "2" | "3" | "4";
};

/** Container-queried gallery section matching AI Studio's rounded app container. */
export function StudioGallery({
  title,
  headingId,
  count,
  action,
  surface = "container",
  columns = "auto",
  className,
  children,
  ...rest
}: StudioGalleryProps) {
  return (
    <section
      {...rest}
      aria-labelledby={headingId}
      data-surface={surface}
      className={cx("lyco-studio-gallery", className)}
    >
      <div className="lyco-studio-section-head">
        <div className="lyco-studio-section-title-wrap">
          <h2
            id={headingId}
            tabIndex={headingId ? -1 : undefined}
            className="lyco-studio-section-title"
          >
            {title}
          </h2>
          {count !== undefined && (
            <span className="lyco-studio-section-count">{count}</span>
          )}
        </div>
        {action}
      </div>
      <div className="lyco-studio-grid" data-columns={columns}>
        {children}
      </div>
    </section>
  );
}

export type StudioAppCardTone = "neutral" | "blue" | "green" | "amber" | "purple";

export type StudioAppCardProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "title"
> & {
  title: ReactNode;
  description?: ReactNode;
  tag?: ReactNode;
  meta?: ReactNode;
  icon?: IconType;
  tone?: StudioAppCardTone;
  variant?: "card" | "compact";
  external?: boolean;
};

/** Responsive M3 app/service card with container-safe layout and mouse-only hover lift. */
export function StudioAppCard({
  title,
  description,
  tag,
  meta,
  icon: Icon,
  tone = "neutral",
  variant = "card",
  external,
  className,
  ...rest
}: StudioAppCardProps) {
  if (variant === "compact") {
    return (
      <a
        {...rest}
        data-tone={tone}
        data-variant="compact"
        className={cx("lyco-studio-card", className)}
      >
        {Icon && (
          <span className="lyco-studio-card-icon" aria-hidden="true">
            <Icon size={20} strokeWidth={1.7} aria-hidden />
          </span>
        )}
        <span className="lyco-studio-card-body">
          <span className="lyco-studio-card-title">{title}</span>
          {description && (
            <span className="lyco-studio-card-desc">{description}</span>
          )}
        </span>
        {tag && <span className="lyco-studio-card-tag">{tag}</span>}
        <span className="lyco-studio-card-go" aria-hidden="true">
          {external ? "↗" : "›"}
        </span>
      </a>
    );
  }

  return (
    <a
      {...rest}
      data-tone={tone}
      data-variant="card"
      className={cx("lyco-studio-card", className)}
    >
      <div className="lyco-studio-card-top">
        {Icon && (
          <span className="lyco-studio-card-icon" aria-hidden="true">
            <Icon size={20} strokeWidth={1.7} aria-hidden />
          </span>
        )}
        <span className="lyco-studio-card-go" aria-hidden="true">
          {external ? "↗" : "›"}
        </span>
      </div>
      <div className="lyco-studio-card-body">
        <span className="lyco-studio-card-title">{title}</span>
        {description && (
          <span className="lyco-studio-card-desc">{description}</span>
        )}
      </div>
      {(tag || meta) && (
        <div className="lyco-studio-card-foot">
          {tag && <span className="lyco-studio-card-tag">{tag}</span>}
          {!tag && meta && <span className="lyco-studio-card-tag">{meta}</span>}
        </div>
      )}
    </a>
  );
}

export type StudioButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "tonal" | "ghost";
  icon?: IconType;
};

export function StudioButton({
  variant = "primary",
  icon: Icon,
  className,
  children,
  ...rest
}: StudioButtonProps) {
  return (
    <a
      {...rest}
      className={cx("lyco-studio-btn", `lyco-studio-btn-${variant}`, className)}
    >
      {Icon && <Icon size={17} strokeWidth={1.8} aria-hidden />}
      <span>{children}</span>
    </a>
  );
}
