import preview from "../../../.storybook/preview.js";
import { expect, waitFor } from "storybook/test";
import Layout from "./layout";

const meta = preview.meta({
  title: "Components/Layout",
  component: Layout,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    location: {
      control: "object",
      description: "Location object with pathname property",
    },
    children: {
      control: "text",
      description: "Page content to render inside the layout",
    },
    showHeroSection: {
      control: "boolean",
      description: "Whether to show the hero section",
    },
  },
  args: {
    location: { pathname: "/" },
    children: (
      <div style={{ padding: "2rem" }}>
        <h1>Page Content</h1>
        <p>This is the main content area of the page.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    ),
    showHeroSection: false,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("banner")).toHaveLength(1);
    const banner = canvas.getByRole("banner");

    await expect(banner).toBeVisible();
    await expect(banner.querySelector("header")).toBeNull();
    await expect(banner).toContainElement(canvas.getByRole("navigation"));
    await expect(canvas.getByRole("main")).not.toContainElement(banner);
    await expect(canvas.getByRole("contentinfo")).not.toContainElement(banner);
  },
});

export const Default = meta.story({});

export const SkipToContent = Default.extend({
  play: async ({ canvas, userEvent }) => {
    const skipLink = canvas.getByRole("link", { name: "Skip to main content" });
    const main = canvas.getByRole("main");

    await userEvent.tab();
    await expect(skipLink).toHaveFocus();
    await expect(skipLink).toBeVisible();
    await expect(skipLink).toHaveAttribute("href", `#${main.id}`);
    await userEvent.keyboard("{Enter}");
    await expect(main).toHaveFocus();
  },
});

export const WithHeroImage = meta.story({
  args: {
    showHeroSection: true,
  },
});

/** View the story in canvas (select the story in the left panel).  It doesn't render correctly in docs view */
export const SmallerScreenLayout = meta.story({
  globals: {
    // 👇 Override viewport for this story
    viewport: { value: "iphone5", isRotated: false },
  },
});

/** View the story in canvas (select the story in the left panel).  It doesn't render correctly in docs view */
export const SmallerScreenLayoutWithHeroImage = SmallerScreenLayout.extend({
  args: {
    showHeroSection: true,
  },
});

export const ShortPage = Default.extend({
  globals: {
    viewport: { value: "ipad12p", isRotated: false },
  },
  args: {
    children: <h1>A short page</h1>,
  },
  play: async ({ canvas, canvasElement }) => {
    const view = canvasElement.ownerDocument.defaultView;
    const header = canvas.getByRole("banner");
    const footer = canvas.getByRole("contentinfo");

    await expect(header.getBoundingClientRect().top).toBeCloseTo(0, 0);
    await expect(footer.getBoundingClientRect().bottom).toBeCloseTo(
      view.innerHeight,
      0,
    );
  },
});

export const LongPage = Default.extend({
  globals: {
    viewport: { value: "ipad12p", isRotated: false },
  },
  args: {
    children: (
      <>
        <h1>A long page</h1>
        {Array.from({ length: 30 }, (_, index) => (
          <p key={index}>
            Explore Foxley Wood, learn about its wildlife, and join our
            volunteers to help care for the nature reserve.
          </p>
        ))}
      </>
    ),
  },
  play: async ({ canvas, canvasElement }) => {
    const document = canvasElement.ownerDocument;
    const view = document.defaultView;
    const header = canvas.getByRole("banner");
    const footer = canvas.getByRole("contentinfo");
    const initialHeaderHeight = header.getBoundingClientRect().height;

    await expect(
      view.getComputedStyle(document.documentElement).overscrollBehaviorY,
    ).toBe("none");
    await expect(view.getComputedStyle(document.body).overscrollBehaviorY).toBe(
      "none",
    );
    await expect(document.documentElement.scrollHeight).toBeGreaterThan(
      view.innerHeight * 2,
    );

    try {
      view.scrollTo(0, view.innerHeight);
      await waitFor(() => expect(view.scrollY).toBeGreaterThan(0));
      await expect(header.getBoundingClientRect().top).toBeCloseTo(0, 0);
      await expect(header.getBoundingClientRect().height).toBeCloseTo(
        initialHeaderHeight,
        0,
      );

      view.scrollTo(0, document.documentElement.scrollHeight);
      await waitFor(() =>
        expect(footer.getBoundingClientRect().bottom).toBeCloseTo(
          view.innerHeight,
          0,
        ),
      );
      await expect(header.getBoundingClientRect().top).toBeCloseTo(0, 0);
    } finally {
      view.scrollTo(0, 0);
    }
  },
});

export const LongPageOnMobile = LongPage.extend({
  globals: {
    viewport: { value: "iphone5", isRotated: false },
  },
});
