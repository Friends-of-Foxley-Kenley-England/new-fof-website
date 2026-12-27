import React from "react";
import { render } from "@testing-library/react";
import Layout from "./layout";

describe("Layout", () => {
  beforeEach(() => {
    const useStaticQuery = jest.spyOn(require("gatsby"), "useStaticQuery");
    useStaticQuery.mockImplementation(() => ({
      site: {
        siteMetadata: {
          title: "Friends of Foxley",
          menuLinks: [
            { name: "Home", link: "/" },
            { name: "About", link: "/about" },
          ],
        },
      },
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders children content", () => {
    const { getByText } = render(
      <Layout location={{ pathname: "/" }}>
        <p>Test content</p>
      </Layout>,
    );

    const text = getByText("Test content");
    expect(text).toBeInTheDocument();
  });

  it.each([false, true])(
    "renders a single top-level header with showHeroSection=%s",
    showHeroSection => {
      const { container, getByRole } = render(
        <Layout location={{ pathname: "/" }} showHeroSection={showHeroSection}>
          <p>Test content</p>
        </Layout>,
      );

      expect(container.querySelectorAll("header")).toHaveLength(1);
      const banner = getByRole("banner");
      expect(banner).toContainElement(getByRole("navigation"));
      expect(getByRole("main")).not.toContainElement(banner);
      expect(getByRole("contentinfo")).not.toContainElement(banner);
    },
  );

  it("renders hero section when showHeroSection is true", () => {
    const { getByRole } = render(
      <Layout location={{ pathname: "/" }} showHeroSection>
        <p>Test content</p>
      </Layout>,
    );

    const heading = getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Friends of Foxley");
  });

  it("does not render hero section by default", () => {
    const { queryByRole } = render(
      <Layout location={{ pathname: "/" }}>
        <p>Test content</p>
      </Layout>,
    );

    const heading = queryByRole("heading", { level: 1 });
    expect(heading).not.toBeInTheDocument();
  });

  it("renders children content with useWideLayout", () => {
    const { getByText } = render(
      <Layout location={{ pathname: "/" }} useWideLayout>
        <p>Test content</p>
      </Layout>,
    );

    const text = getByText("Test content");
    expect(text).toBeInTheDocument();
  });
});
