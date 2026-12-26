import preview from "../../../.storybook/preview.js";
import Bio from "./bio";

const meta = preview.meta({
  title: "Components/Bio",
  component: Bio,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {},
});
