import preview from "../../../.storybook/preview.js";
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
});
