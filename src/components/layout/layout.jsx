import { useRef } from "react";
import { useStaticQuery, graphql } from "gatsby";
import * as style from "./layout.module.css";
import SiteHeader from "../site-header";
import SiteFooter from "../site-footer";
import HeroSection from "../hero-section";

const Layout = ({
  location,
  children,
  showHeroSection = false,
  useWideLayout = false,
}) => {
  const mainRef = useRef(null);
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
          menuLinks {
            name
            link
          }
        }
      }
    }
  `);

  const rootPath = `${__PATH_PREFIX__}/`;
  const isRootPath = location.pathname === rootPath;

  return (
    <div className={style.layout}>
      <a
        className={style.skipLink}
        href="#main-content"
        onClick={event => {
          if (mainRef.current) {
            event.preventDefault();
            mainRef.current.focus();
          }
        }}
      >
        Skip to main content
      </a>
      <SiteHeader
        menuLinks={data?.site?.siteMetadata?.menuLinks}
        siteTitle={data?.site?.siteMetadata?.title}
      />

      {showHeroSection && (
        <HeroSection title={data?.site?.siteMetadata?.title} />
      )}

      <div className={style.globalWrapper} data-is-root-path={isRootPath}>
        <main
          ref={mainRef}
          id="main-content"
          tabIndex={-1}
          className={
            useWideLayout ? style.wideWidthWrapper : style.standardWidthWrapper
          }
        >
          {children}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
};

export default Layout;
