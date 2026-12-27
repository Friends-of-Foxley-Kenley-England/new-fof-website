import preview from "../preview.js";
import { expect, waitFor } from "storybook/test";
import ResourcesPage from "../../src/pages/resources";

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
  title: "Pages/Resources Page",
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
  play: async ({ canvas, canvasElement, args }) => {
    const document = canvasElement.ownerDocument;
    const view = document.defaultView;
    const list = canvas.getByRole("list");
    const mainBounds = canvas.getByRole("main").getBoundingClientRect();
    const listBounds = list.getBoundingClientRect();

    await expect(mainBounds.width).toBeLessThanOrEqual(672);
    if (view.innerWidth <= 640) {
      await expect(listBounds.left).toBeGreaterThanOrEqual(12);
      await expect(listBounds.width).toBeGreaterThan(mainBounds.width);
    }

    const resources =
      args.data.allContentfulResourcesPage.nodes[0].resourceFiles;

    await expect(
      parseFloat(view.getComputedStyle(list).paddingInlineStart),
    ).toBe(0);
    await expect(canvas.getAllByRole("listitem")).toHaveLength(
      resources.length,
    );
    await expect(
      parseFloat(view.getComputedStyle(list).rowGap),
    ).toBeGreaterThanOrEqual(24);

    for (const resource of resources) {
      const link = canvas.getByRole("link", { name: resource.title });
      const icon = link.querySelector("img");
      const title = link.querySelector("span");

      await waitFor(() => expect(icon.naturalWidth).toBeGreaterThan(0));
      const iconBounds = icon.getBoundingClientRect();
      const titleBounds = title.getBoundingClientRect();

      await expect(iconBounds.top + iconBounds.height / 2).toBeCloseTo(
        titleBounds.top + titleBounds.height / 2,
        0,
      );

      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", resource.url);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(icon).toHaveAttribute("alt", "");
      await expect(iconBounds.left).toBeGreaterThanOrEqual(listBounds.left);
      await expect(titleBounds.left - iconBounds.right).toBeGreaterThanOrEqual(
        16,
      );
      await expect(titleBounds.right).toBeCloseTo(listBounds.right, 0);
      await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(
        44,
      );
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

export const Tablet = meta.story({
  globals: {
    viewport: { value: "ipad", isRotated: false },
  },
});

export const LongTitles = Mobile.extend({
  args: {
    data: {
      allContentfulResourcesPage: {
        nodes: [
          {
            title: "Resources",
            subTitle:
              "Surveys, management plans and documents about Foxley Wood.",
            resourceFiles: [
              {
                ...resourceFiles[0],
                title:
                  "Plant Survey S&W hedgerows in Higher Drive Recreation Ground — detailed species records and volunteer observations, April 2024",
              },
              {
                ...resourceFiles[1],
                title:
                  "FoxleyWoodSpeciesSurveyRecordsAndVolunteerObservationsForTheNatureReserve2024.csv",
              },
            ],
          },
        ],
      },
    },
  },
});
