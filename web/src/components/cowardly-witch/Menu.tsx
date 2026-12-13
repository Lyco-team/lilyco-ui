import {
  ICON_DOG_SVG,
  ICON_MOON_SVG,
  ICON_MOUNTAIN_SVG,
  ICON_STAR_SVG,
  MENU_TITLE_SVG,
  TITLE_MEMORIES_SVG,
  TITLE_PRODUCT_SVG,
  TITLE_PROFILE_SVG,
  TITLE_SITE_SVG,
} from "./assets";

export type ExactMenuRoute = "/profile" | "/site" | "/product" | "/memories";

export interface ExactMenuProps {
  state: "none" | "open" | "close";
  onClose: () => void;
  onNavigate?: (route: ExactMenuRoute) => void;
}

const NAV_ITEMS: {
  to: ExactMenuRoute;
  icon: string;
  iconAlt: string;
  title: string;
  titleAlt: string;
}[] = [
  {
    to: "/profile",
    icon: ICON_STAR_SVG,
    iconAlt: "星",
    title: TITLE_PROFILE_SVG,
    titleAlt: "わたしについて",
  },
  {
    to: "/site",
    icon: ICON_MOON_SVG,
    iconAlt: "月",
    title: TITLE_SITE_SVG,
    titleAlt: "サイトについて",
  },
  {
    to: "/product",
    icon: ICON_DOG_SVG,
    iconAlt: "犬",
    title: TITLE_PRODUCT_SVG,
    titleAlt: "作ったもの",
  },
  {
    to: "/memories",
    icon: ICON_MOUNTAIN_SVG,
    iconAlt: "山",
    title: TITLE_MEMORIES_SVG,
    titleAlt: "思い出",
  },
];

export function ExactMenu({ state, onClose, onNavigate }: ExactMenuProps) {
  return (
    <div className="menu" data-state={state}>
      <section className="menu__space">
        <div />
        <div />
        <div />
        <div />
      </section>
      <section className="menu__box">
        <div className="bg" />
        <img className="menu-title" src={MENU_TITLE_SVG} alt="どれにする？" />
        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.to}
              href={`#${item.to}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(item.to);
                onClose();
              }}
            >
              <div className="inner">
                <div className="icon">
                  <img src={item.icon} alt={item.iconAlt} />
                </div>
                <img className="title" src={item.title} alt={item.titleAlt} />
              </div>
            </a>
          ))}
        </nav>
        <div className="colors">
          <div />
          <div />
          <div />
          <div />
        </div>
      </section>
      <button type="button" className="menu__close-btn" onClick={onClose}>
        <div />
        <div />
      </button>
    </div>
  );
}
