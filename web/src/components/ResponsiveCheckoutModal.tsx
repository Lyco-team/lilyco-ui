import type { ReactNode } from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";
import { useOptionalLilyco } from "../i18n/provider";

// Component props DTO (>4 fields due to modal slots, labels, and state handlers).
export interface ResponsiveCheckoutModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  /** Accessible close button label. Defaults to localized `closeModal`. */
  closeLabel?: string;
  /** Desktop left column preview (e.g. full MetallicPassCard + highlights) */
  desktopPreview: ReactNode;
  /** Mobile compact top preview (e.g. max-w-[248px] compact MetallicPassCard) */
  mobilePreview?: ReactNode;
  /** Main interactive checkout body (cycle picker + payment actions) */
  children: ReactNode;
}

/**
 * Responsive luxury checkout modal:
 * - Desktop (md+): centered dialog with 2-column preview + checkout layout
 * - Mobile (< md): bottom sheet with compact metallic card preview + 1-screen checkout (zero scrolling)
 */
export function ResponsiveCheckoutModal({
  open,
  onClose,
  title,
  subtitle,
  closeLabel,
  desktopPreview,
  mobilePreview,
  children,
}: ResponsiveCheckoutModalProps) {
  const ctx = useOptionalLilyco();
  const resolvedCloseLabel =
    closeLabel ?? ctx?.messages.a11y.closeModal ?? "Close";
  return (
    <Drawer.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-50 mx-auto w-full md:max-w-3xl rounded-t-[28px] md:rounded-[28px] border bg-card text-card-foreground shadow-2xl outline-none flex flex-col max-h-[90dvh] md:max-h-[85vh]">
          <div className="mx-auto mt-3 h-1 w-8 shrink-0 rounded-full bg-muted-foreground/40 md:hidden" aria-hidden="true" />
          <div className="flex-1 overflow-y-auto px-4 pt-3 pb-4 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <Drawer.Title className="text-[22px] leading-7 md:text-lg font-semibold tracking-tight truncate">
                  {title}
                </Drawer.Title>
                {subtitle && (
                  <Drawer.Description className="text-sm leading-5 md:text-xs text-muted-foreground mt-1 line-clamp-2">
                    {subtitle}
                  </Drawer.Description>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={resolvedCloseLabel}
                className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full hover:bg-accent cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-4 md:gap-6 md:grid-cols-2 items-start">
              <div className="hidden md:block space-y-3">{desktopPreview}</div>
              <div className="space-y-4 pb-[max(16px,env(safe-area-inset-bottom))]">
                {mobilePreview && (
                  <div className="md:hidden max-w-[264px] mx-auto">
                    {mobilePreview}
                  </div>
                )}
                {children}
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
