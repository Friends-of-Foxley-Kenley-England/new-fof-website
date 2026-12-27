import preview from "../../.storybook/preview.js";
import { expect } from "storybook/test";
import ResourcesPage from "../pages/resources";

const resourceFiles = [
  {
    id: "plant-survey",
    title: "Plant Survey S&W hedgerows in Higher Drive Rec 7 April 2024",
    url: "https://example.org/resources/plant-survey.pdf",
    file: { contentType: "application/pdf" },
  },
  {
    id: "species-records",
    title: "Woodland species survey records",
    url: "https://example.org/resources/species.csv",
    file: { contentType: "text/csv" },
  },
  {
    id: "management-plan",
    title: "Woodland management work plan",
    url: "https://example.org/resources/management-plan.xlsx",
    file: {
      contentType:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
  },
  {
    id: "woodland-map",
    title: "Foxley Wood map",
    url: "https://example.org/resources/map.png",
    file: { contentType: "image/png" },
  },
  {
    id: "other-document",
    title: "Membership information",
    url: "https://example.org/resources/membership",
    file: { contentType: "application/octet-stream" },
  },
];

const meta = preview.meta({
  component: ResourcesPage,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    location: { pathname: "/resources" },
    data: {
      allContentfulResourcesPage: {
        nodes: [
          {
            title: "Resources",
            subTitle:
              "Surveys, management plan, membership application form and other interesting documents.",
            resourceFiles,
          },
        ],
      },
    },
  },
  play: async ({ canvas, canvasElement }) => {
    const document = canvasElement.ownerDocument;
    const view = document.defaultView;
    const list = canvas.getByRole("list");
    const mainBounds = canvas.getByRole("main").getBoundingClientRect();

    // The outside markers need a 32px icon column plus space before the text.
    await expect(
      parseFloat(view.getComputedStyle(list).paddingInlineStart),
    ).toBeGreaterThanOrEqual(40);
    await expect(canvas.getAllByRole("listitem")).toHaveLength(
      resourceFiles.length,
    );

    for (const item of canvas.getAllByRole("listitem")) {
      await expect(view.getComputedStyle(item).listStyleImage).not.toBe("none");
      await expect(
        item.getBoundingClientRect().left - 40,
      ).toBeGreaterThanOrEqual(mainBounds.left);
    }

    for (const resource of resourceFiles) {
      const link = canvas.getByRole("link", { name: resource.title });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", resource.url);
    }

    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      view.innerWidth,
    );
  },
});

export const Desktop = meta.story({
  globals: {
    viewport: { value: "ipad12p", isRotated: false },
  },
});

export const Mobile = meta.story({
  globals: {
    viewport: { value: "iphone5", isRotated: false },
  },
});
