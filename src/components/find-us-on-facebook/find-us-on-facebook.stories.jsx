import preview from "../../../.storybook/preview.js";
import { expect } from "storybook/test";
import FindUsOnFacebook from "./find-us-on-facebook";
import "../../style.variables.css";

const meta = preview.meta({
  title: "Components/FindUsOnFacebook",
  component: FindUsOnFacebook,
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
  argTypes: {
    useWhiteGraphic: {
      control: "boolean",
      description: "Use white version of Facebook logo",
    },
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", {
      name: "Visit our Facebook page (opens in new tab)",
    });

    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      "href",
      "https://www.facebook.com/FriendsOfFoxley",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(
      canvas.getByRole("img", { name: "find us on facebook" }),
    ).toBeVisible();
  },
});

export const Default = meta.story({
  args: {
    useWhiteGraphic: false,
  },
});

export const WhiteGraphic = meta.story({
  args: {
    useWhiteGraphic: true,
  },
  render: args => (
    <div
      style={{ backgroundColor: "var(--color-dark-green)", padding: "3rem" }}
    >
      <p style={{ color: "white", fontSize: "1.2rem" }}>
        Note: the graphic is white, but the background colour can be whatever
        you like{" "}
      </p>

      <FindUsOnFacebook {...args} />
    </div>
  ),
});
