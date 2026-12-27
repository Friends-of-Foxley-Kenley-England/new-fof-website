/** @jest-environment node */

const path = require("path");
const { createPages } = require("./gatsby-node");
const redirects = require("./redirects.json");

describe("Gatsby page generation", () => {
  let graphql;
  let createPage;
  let reporter;

  const runCreatePages = (workdays = [], news = []) => {
    graphql.mockResolvedValue({
      data: {
        allContentfulWorkDay: { nodes: workdays },
        allContentfulNews: { nodes: news },
      },
    });

    return createPages({ graphql, actions: { createPage }, reporter });
  };

  const pagesFor = prefix =>
    createPage.mock.calls
      .map(([page]) => page)
      .filter(page => page.path.startsWith(`${prefix}/`));

  beforeEach(() => {
    graphql = jest.fn();
    createPage = jest.fn();
    reporter = { panicOnBuild: jest.fn() };
    jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("requests every work day in date order without a page-generation limit", async () => {
    await runCreatePages();

    const query = graphql.mock.calls[0][0];
    const workdayArguments = query.match(/allContentfulWorkDay\(([^)]*)\)/)[1];

    expect(workdayArguments).toMatch(/sort:\s*\{\s*dateOfWorkday:\s*DESC\s*\}/);
    expect(workdayArguments).not.toMatch(/\blimit\s*:/);
  });

  it("requests news in the same newest-first order as the news listing", async () => {
    await runCreatePages();

    expect(graphql.mock.calls[0][0]).toMatch(
      /allContentfulNews\(sort:\s*\{\s*createdAt:\s*DESC\s*\}\)/,
    );
  });

  it("creates all work-day pages, including entries beyond the former 30-page cap", async () => {
    const workdays = Array.from({ length: 35 }, (_, index) => ({
      id: `workday-${index}`,
      slug: `work-day-${index}`,
    }));

    await runCreatePages(workdays);

    const pages = pagesFor("work-days");
    expect(pages).toHaveLength(workdays.length);

    workdays.forEach((post, index) => {
      expect(pages[index]).toEqual({
        path: `work-days/${post.slug}`,
        component: path.resolve("./src/templates/work-day-information.jsx"),
        context: {
          id: post.id,
          previousPostId: workdays[index - 1]?.id ?? null,
          nextPostId: workdays[index + 1]?.id ?? null,
        },
      });
    });
  });

  it("links news pages to their date-ordered neighbours", async () => {
    await runCreatePages(
      [],
      [
        { id: "newest", slug: "newest-news" },
        { id: "middle", slug: "middle-news" },
        { id: "oldest", slug: "oldest-news" },
      ],
    );

    expect(pagesFor("news").map(page => page.context)).toEqual([
      { id: "newest", previousPostId: null, nextPostId: "middle" },
      { id: "middle", previousPostId: "newest", nextPostId: "oldest" },
      { id: "oldest", previousPostId: "middle", nextPostId: null },
    ]);
  });

  it("still creates legacy pages when there are no news or work-day entries", async () => {
    await runCreatePages();

    expect(createPage).toHaveBeenCalledTimes(redirects.length);
    redirects.forEach(redirect => {
      expect(createPage).toHaveBeenCalledWith({
        path: redirect.fromPath,
        component: path.resolve(redirect.componentPath),
      });
    });
  });

  it("reports GraphQL errors without creating partial pages", async () => {
    const errors = [new Error("Contentful query failed")];
    graphql.mockResolvedValue({ errors });

    await createPages({ graphql, actions: { createPage }, reporter });

    expect(reporter.panicOnBuild).toHaveBeenCalledWith(
      "There was an error loading the work days and news",
      errors,
    );
    expect(createPage).not.toHaveBeenCalled();
  });
});
