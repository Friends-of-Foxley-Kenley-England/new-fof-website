import React from "react";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SiteHeader from "./site-header";

describe("SiteHeader", () => {
  const mockMenuLinks = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" },
  ];

  it("renders the header element", () => {
    const { container } = render(
      <SiteHeader siteTitle="Test Site" menuLinks={mockMenuLinks} />,
    );
    const header = container.querySelector("header");

    expect(header).toBeInTheDocument();
  });

  it("displays the site title", () => {
    const { getByText } = render(
      <SiteHeader siteTitle="Test Site" menuLinks={mockMenuLinks} />,
    );
    const title = getByText("Test Site");

    expect(title).toBeInTheDocument();
  });

  it("renders navigation links", () => {
    const { getByText } = render(
      <SiteHeader siteTitle="Test Site" menuLinks={mockMenuLinks} />,
    );

    expect(getByText("Home")).toBeInTheDocument();
    expect(getByText("About")).toBeInTheDocument();
    expect(getByText("Contact")).toBeInTheDocument();
  });

  it("renders a collapsed menu button controlling the navigation links", () => {
    const { getByRole } = render(
      <SiteHeader siteTitle="Test Site" menuLinks={mockMenuLinks} />,
    );
    const toggle = getByRole("button", { name: "Toggle navigation menu" });

    expect(toggle).toHaveAttribute("type", "button");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(
      document.getElementById(toggle.getAttribute("aria-controls")),
    ).toContainElement(getByRole("link", { name: "Home" }));
  });

  it("opens and closes the menu with Enter and Space", async () => {
    const user = userEvent.setup();
    const { getByRole } = render(
      <SiteHeader siteTitle="Test Site" menuLinks={mockMenuLinks} />,
    );
    const toggle = getByRole("button", { name: "Toggle navigation menu" });

    await user.tab();
    expect(toggle).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.keyboard(" ");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("closes with Escape and returns focus from a link to the toggle", async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<SiteHeader menuLinks={mockMenuLinks} />);
    const toggle = getByRole("button", { name: "Toggle navigation menu" });

    await user.click(toggle);
    await user.tab();
    expect(getByRole("link", { name: "Home" })).toHaveFocus();
    await user.keyboard("{Escape}");

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("closes the menu when a navigation link is selected", async () => {
    const user = userEvent.setup();
    const { getByRole } = render(<SiteHeader menuLinks={mockMenuLinks} />);
    const toggle = getByRole("button", { name: "Toggle navigation menu" });

    await user.click(toggle);
    await user.click(getByRole("link", { name: "Home" }));

    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("uses default site title when not provided", () => {
    const { container } = render(<SiteHeader menuLinks={mockMenuLinks} />);
    const title = container.querySelector("p");

    expect(title).toHaveTextContent("");
  });
});
