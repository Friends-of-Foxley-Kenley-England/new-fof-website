import preview from "../../../.storybook/preview.js";
import HeroSection from "./hero-section";

const meta = preview.meta({
  title: "Components/HeroSection",
  component: HeroSection,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {},
});
