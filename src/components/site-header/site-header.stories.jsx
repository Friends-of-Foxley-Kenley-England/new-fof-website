import preview from "../../../.storybook/preview.js";
import { expect } from "storybook/test";
import SiteHeader from "./site-header";

const meta = preview.meta({
  title: "Components/SiteHeader",
  component: SiteHeader,
  parameters: {
    layout: "fullscreen",
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
  argTypes: {
    siteTitle: {
      control: "text",
      description: "The site title displayed in the header",
    },
    menuLinks: {
      control: "object",
      description: "Array of menu link objects with name and link properties",
    },
  },
  args: {
    siteTitle: "Friends of Foxley",
    menuLinks: [
      { name: "Home", link: "/" },
      { name: "About", link: "/about" },
      { name: "Events", link: "/events" },
      { name: "Contact", link: "/contact" },
    ],
  },
});

export const Default = meta.story({
  globals: {
    viewport: { value: "ipad12p", isRotated: false },
  },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole("navigation")).toBeVisible();

    for (const { name, link: href } of args.menuLinks) {
      const link = canvas.getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", href);
    }
  },
});

/** View the story in canvas (select the story in the left panel).  It doesn't render correctly in docs view */
export const SmallerScreens = meta.story({
  globals: {
    // 👇 Override viewport for this story
    viewport: { value: "iphone5", isRotated: false },
  },
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole("checkbox", { hidden: true });
    const toggle = canvas.getByText("☰", { selector: "label" });
    const homeLink = canvas.getByText("Home", { selector: "a" });

    await expect(menu).not.toBeChecked();
    await expect(homeLink).not.toBeVisible();
    await userEvent.click(toggle);
    await expect(menu).toBeChecked();
    await expect(homeLink).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Home", exact: true }),
    ).toHaveAttribute("href", "/");
    await userEvent.click(toggle);
    await expect(menu).not.toBeChecked();
    await expect(homeLink).not.toBeVisible();
  },
});
