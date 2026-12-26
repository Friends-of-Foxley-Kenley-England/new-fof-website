import preview from "../../../.storybook/preview.js";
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
});

export const Default = meta.story({
  args: {
    href: "https://example.com",
    children: "Visit Example",
  },
});
