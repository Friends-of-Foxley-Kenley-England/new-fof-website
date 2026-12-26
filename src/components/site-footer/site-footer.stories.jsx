import preview from "../../../.storybook/preview.js";
import { expect } from "storybook/test";
import SiteFooter from "./site-footer";

const meta = preview.meta({
  title: "Components/SiteFooter",
  component: SiteFooter,
  parameters: {
    layout: "fullscreen",
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {},
  render: args => (
    <div
      style={{
        height: "50vh",
        display: "flex",
        flexDirection: "column",
        marginTop: "0px",
        backgroundColor: "var(--color-white)",
      }}
    >
      <div style={{ flex: 1, padding: "var(--spacing-5)" }}>
        <h1>Heading</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione
          tempore quos, nesciunt a odio quia distinctio, omnis magni molestiae
          et veniam molestias! Libero consequuntur nesciunt excepturi minus
          autem, hic ab.
        </p>
      </div>
      <SiteFooter {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("contentinfo")).toBeVisible();

    const links = [
      [
        "Visit our Facebook page (opens in new tab)",
        "https://www.facebook.com/FriendsOfFoxley",
      ],
      ["Visit Gatsby website (opens in new tab)", "https://www.gatsbyjs.com"],
      [
        "Visit Eloise Taylor's GitHub profile (opens in new tab)",
        "https://github.com/eloisetaylor5693",
      ],
    ];

    for (const [name, href] of links) {
      const link = canvas.getByRole("link", { name });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  },
});
