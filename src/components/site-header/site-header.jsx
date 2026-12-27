import { memo, useId, useRef, useState } from "react";
import { Link } from "gatsby";
import * as style from "./site-header.module.css";

const isActive = ({ isCurrent }) => {
  return isCurrent ? { className: style.isOnThisPage } : {};
};

/**
 * @typedef {object} NavigationLink
 * @property {string} name - Visible text for the navigation link.
 * @property {string} link - Site-relative destination URL.
 */

/**
 * @typedef {object} SiteHeaderProps
 * @property {string} [siteTitle] - Site title displayed beside the mobile menu.
 * @property {NavigationLink[]} menuLinks - Links displayed in the navigation menu.
 */

/**
 * Responsive site navigation with a collapsible menu on smaller screens.
 * @param {SiteHeaderProps} props
 */
const SiteHeader = ({ siteTitle = "", menuLinks = [] }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);

  const handleKeyDown = event => {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
      toggleRef.current?.focus();
      event.preventDefault();
    }
  };

  return (
    <header className={style.siteHeader}>
      <nav
        aria-label="Main navigation"
        className={style.navigationBar}
        onKeyDown={handleKeyDown}
      >
        <button
          ref={toggleRef}
          type="button"
          className={style.menuToggle}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={() => setIsMenuOpen(open => !open)}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <div
          id={menuId}
          className={style.navigationLinks}
          data-expanded={isMenuOpen}
        >
          {menuLinks.map(link => (
            <Link
              getProps={isActive}
              to={link.link}
              key={link.name}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <p className={style.title} data-menu-open={isMenuOpen}>
          {siteTitle}
        </p>
      </nav>
    </header>
  );
};

export default memo(SiteHeader);
