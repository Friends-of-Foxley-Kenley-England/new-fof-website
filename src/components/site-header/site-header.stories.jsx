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
    await expect(canvas.queryByRole("button")).toBeNull();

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
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("button", {
      name: "Toggle navigation menu",
    });
    const homeLink = canvas.getByText("Home", { selector: "a" });

    const toggleBounds = toggle.getBoundingClientRect();
    const iconBounds = toggle.querySelector("svg").getBoundingClientRect();
    const titleBounds = canvas
      .getByText(args.siteTitle)
      .getBoundingClientRect();
    const headerBounds = canvas.getByRole("banner").getBoundingClientRect();
    const toggleCentre = toggleBounds.top + toggleBounds.height / 2;

    await expect(iconBounds.top + iconBounds.height / 2).toBeCloseTo(
      toggleCentre,
      0,
    );
    await expect(titleBounds.top + titleBounds.height / 2).toBeCloseTo(
      toggleCentre,
      0,
    );
    await expect(headerBounds.top + headerBounds.height / 2).toBeCloseTo(
      toggleCentre,
      0,
    );

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(homeLink).not.toBeVisible();
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(homeLink).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Home", exact: true }),
    ).toHaveAttribute("href", "/");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(homeLink).not.toBeVisible();
  },
});

export const KeyboardNavigation = SmallerScreens.extend({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", {
      name: "Toggle navigation menu",
    });
    const homeLink = canvas.getByText("Home", { selector: "a" });

    await userEvent.tab();
    await expect(toggle).toHaveFocus();
    await userEvent.tab();
    await expect(homeLink).not.toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(toggle).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(homeLink).toBeVisible();
    await userEvent.tab();
    await expect(homeLink).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toHaveFocus();
    await expect(homeLink).not.toBeVisible();

    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  },
});

export const ExpandedMenu = SmallerScreens.extend({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", {
      name: "Toggle navigation menu",
    });

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("link", { name: "Home" })).toBeVisible();
  },
});

export const WrappedTitle = SmallerScreens.extend({
  args: {
    siteTitle: "Friends of Foxley Wood Nature Reserve Volunteers",
  },
});

export const Tablet = SmallerScreens.extend({
  globals: {
    viewport: { value: "ipad", isRotated: false },
  },
});
