import { useOptionalLilyco } from "../i18n/provider";
import { uiMessages } from "../i18n/messages.generated";

export interface SkipLinkProps {
  /** Target landmark element ID (without `#`). Defaults to `main-content`. */
  targetId?: string;
  /** Accessible visible label when focused. Defaults to localized `skipToMain`. */
  label?: string;
  className?: string;
}

/**
 * Keyboard-first skip navigation link. Hidden off-screen until focused,
 * then moves focus and scrolls smoothly to the main content landmark.
 */
export function SkipLink({
  targetId = "main-content",
  label,
  className,
}: SkipLinkProps) {
  const ctx = useOptionalLilyco();
  const text =
    label ?? ctx?.messages.a11y.skipToMain ?? uiMessages.en.a11y.skipToMain;

  return (
    <a
      href={`#${targetId}`}
      className={className ? `lc-skip-link ${className}` : "lc-skip-link"}
      onClick={(event) => {
        const target = document.getElementById(targetId);
        if (!target) return;
        event.preventDefault();
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }
        target.focus();
        target.scrollIntoView({ block: "start" });
      }}
    >
      {text}
    </a>
  );
}
