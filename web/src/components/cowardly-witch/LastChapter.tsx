import { useState } from "react";
import { Edit3, Github, Instagram, Twitter, Youtube } from "lucide-react";
import { SHARE_TWITTER_SVG } from "./assets";
import { ExactMenu, type ExactMenuRoute } from "./Menu";

export interface LastChapterProps {
  onNavigate?: (route: ExactMenuRoute) => void;
}

export function LastChapter({ onNavigate }: LastChapterProps) {
  const [menuState, setMenuState] = useState<"none" | "open" | "close">("none");

  return (
    <article className="last-chapter">
      <div className="last-chapter__bg-help" />
      <div className="last-chapter__bg" />
      <div className="last-chapter__ball" />
      <div className="last-chapter__frame">
        <div />
        <div />
        <div />
        <div />
      </div>
      <div className="last-chapter__decoration">
        <div className="star" />
        <div className="star" />
        <div className="star" />
        <div className="star" />
        <div className="moon" />
      </div>
      <div className="last-chapter__logo" />
      <nav className="last-chapter__sns-nav">
        <a
          href="https://twitter.com/yui540"
          target="_blank"
          rel="noopener noreferrer"
          title="Twitter"
        >
          <i className="fab fa-twitter" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Twitter size={18} />
          </i>
        </a>
        <a
          href="https://github.com/yui540"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
        >
          <i className="fab fa-github" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Github size={18} />
          </i>
        </a>
        <a
          href="https://yuki540.hatenablog.jp/archive"
          target="_blank"
          rel="noopener noreferrer"
          title="はてなブログ"
        >
          <i className="fas fa-edit" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Edit3 size={18} />
          </i>
        </a>
        <a
          href="https://www.youtube.com/channel/UCcrjkTnjMxXf7wnynsmWMzA/"
          target="_blank"
          rel="noopener noreferrer"
          title="YouTube"
        >
          <i className="fab fa-youtube" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Youtube size={18} />
          </i>
        </a>
        <a
          href="https://www.instagram.com/yui540graphics/"
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram"
        >
          <i className="fab fa-instagram" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Instagram size={18} />
          </i>
        </a>
      </nav>
      <a
        className="last-chapter__share"
        target="_blank"
        rel="noopener noreferrer"
        href="http://twitter.com/intent/tweet?url=https://yui540.graphics&text=『臆病な魔女は、Webサイトに魔法をかけた。』 / @yui540"
      >
        <img src={SHARE_TWITTER_SVG} alt="Twitterでシェアする" title="Twitterでシェアする" />
      </a>
      <button
        type="button"
        className="last-chapter__menu-btn"
        onClick={() => setMenuState("open")}
        aria-label="Open menu"
      >
        <div />
        <div />
        <div />
      </button>
      <ExactMenu
        state={menuState}
        onClose={() => setMenuState("close")}
        onNavigate={onNavigate}
      />
    </article>
  );
}
