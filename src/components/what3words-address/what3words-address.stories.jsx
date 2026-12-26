import preview from "../../../.storybook/preview.js";
import { expect } from "storybook/test";
import What3wordsAddress from "./what3words-address";

const meta = preview.meta({
  title: "Components/What3wordsAddress",
  component: What3wordsAddress,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
});

export const WoodlandWay = meta.story({
  args: {
    words: "loves.final.needed",
    description: "At the entrance in Woodland Way",
  },
  play: async ({ canvas, args }) => {
    const link = canvas.getByRole("link");
    const description = args.description ? `: ${args.description}` : "";

    await expect(link).toBeVisible();
    await expect(link).toHaveTextContent("///loves.final.needed");
    await expect(link).toHaveAccessibleName(
      `View ///loves.final.needed on what3words${description} (opens in new tab)`,
    );
    await expect(link).toHaveAttribute(
      "href",
      "https://map.what3words.com/loves.final.needed",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
});

export const WithoutDescription = WoodlandWay.extend({
  args: {
    description: "",
  },
});
