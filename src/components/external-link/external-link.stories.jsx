import preview from "../../../.storybook/preview.js";
import { expect } from "storybook/test";
import ExternalLink from "./external-link";

const meta = preview.meta({
  title: "Components/ExternalLink",
  component: ExternalLink,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
  argTypes: {
    href: {
      control: "text",
      description: "URL to link to",
    },
    "aria-label": {
      control: "text",
      description: "Accessible label for the link",
    },
    children: {
      control: "text",
      description: "Link content",
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    const link = canvas.getByRole("link");
    const accessibleName = args["aria-label"]
      ? `${args["aria-label"]} (opens in new tab)`
      : args.children;

    await expect(link).toBeVisible();
    await expect(link).toHaveAccessibleName(accessibleName);
    await expect(link).toHaveAttribute("href", args.href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAttribute(
      "title",
      args["aria-label"] ? accessibleName : "Opens in new tab",
    );
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
});

export const Default = meta.story({
  args: {
    href: "https://example.com",
    children: "Visit Example",
  },
});

export const WithAccessibleLabel = Default.extend({
  args: {
    "aria-label": "Visit the Example website",
  },
});
