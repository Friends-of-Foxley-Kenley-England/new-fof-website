# Testing Guide

This project uses Jest and React Testing Library to test Gatsby React components.
Storybook 11 also runs component stories in Chromium using its Vitest addon.

## Storybook Tests

Use the Node version in `.nvmrc` (`nvm use`) and install dependencies with
`yarn install`. This project uses Node 24.21.0. Gatsby currently requires Node
`>=18.0.0 <26`, so Node 26 is not yet a supported project runtime.

```bash
# Install the browser binary once (and again after Playwright upgrades)
yarn playwright install chromium

# Run all stories as browser tests without starting Storybook
yarn storybook:test

# Watch stories for changes
yarn storybook:test:watch

# Include coverage
yarn storybook:test --coverage

# Start the interactive UI or build the static site
yarn storybook
yarn storybook:build
```

The test scripts are separate from `yarn test`, which continues to run Jest.
You can also run tests from Storybook's testing widget.

- `.storybook/main.mjs` and `vitest.config.mjs` use ESM without changing
  Gatsby's CommonJS configuration.
- Storybook's Vitest plugin automatically applies preview and addon annotations;
  no manual `setProjectAnnotations` setup file is needed.
- `.storybook/preview.js` shares styles, backgrounds, viewport settings, and
  accessibility checks between the UI and browser tests.
- Stories use Storybook 11's stable CSF 4 factories. Import the shared preview
  from `.storybook/preview.js`, create component metadata with `preview.meta`,
  and export stories with `meta.story`. Use `Story.extend` to derive a variant
  while inheriting its args and configuration.
- Main and preview configuration use `defineMain` and `definePreview`.
  Preview addons register their annotations through `addonDocs()` and
  `addonA11y()`; the Vitest addon remains configured in main and Vitest.
- Site metadata uses Storybook's `sb.mock` with
  `src/hooks/__mocks__/use-site-metadata.js`. Gatsby and Gatsby Image retain
  lightweight Vite aliases to avoid loading Gatsby's server runtime.
- Import interaction helpers such as `expect` and `fn` from `storybook/test`.
  Define explicit `fn()` callback args when a story needs action spies.
- Browser assertions cover desktop navigation destinations, the mobile menu,
  external-link keyboard focus and custom labels, both Facebook graphics,
  footer links, and what3words addresses with and without descriptions. Link
  checks verify accessible names, destinations, and new-tab attributes without
  navigating to external sites.
- Accessibility defaults to `a11y.test: "todo"`: violations appear in test
  results but do not fail the run. SiteHeader, SiteFooter, ExternalLink,
  FindUsOnFacebook, and What3wordsAddress override this with `"error"`, so their
  accessibility violations fail tests. Rendering and interaction failures
  always fail the run.
- Before enforcing accessibility for another component, inspect its existing
  findings with `yarn exec storybook tools test run`. The current baseline has
  missing main/level-one-heading findings in the SEO story; these remain
  non-blocking rather than disabling any accessibility rules. Layout stories
  assert that the site header is a single, non-nested banner landmark.
- Map stories need `GATSBY_MAPLIBRE_API_KEY` to display the live map. Without
  it, the map component intentionally renders nothing.
- Storybook 11 generates component documentation on the server using the
  project's TypeScript dependency. JavaScript components can provide JSDoc
  types; `propTypes` alone no longer supplies generated prop documentation.
- The Code panel is enabled by default. `yarn storybook` no longer opens a
  browser automatically; use `yarn storybook --open` to opt in.

## Headless Component Documentation

Storybook 11 can list components and show their prop documentation and story
examples without starting a development server or browser:

```bash
# List documented components
yarn storybook:docs

# Include story IDs, useful when selecting a story for testing or review
yarn storybook:docs --withStoryIds

# Inspect a component using an ID from the list
yarn storybook:docs:show --id components-siteheader
yarn storybook:docs:show --id components-locationmap

# Return machine-readable documentation
yarn storybook:docs:show --id components-siteheader --json
```

These commands read the same server-side docgen metadata used by Storybook's
Controls and docs pages. The header and map components use JSDoc prop types so
their descriptions, required props, and types are available to both developers
and automation. When adding JavaScript components, document their props with
JSDoc rather than relying solely on `propTypes`.

## Running Tests

```bash
# Run all tests
yarn test

# Run tests in watch mode (re-runs on file changes)
yarn test:watch

# Run tests with coverage report
yarn test:coverage
```

## Test Structure

Tests are located in `__tests__` directories alongside the components they test:

```
src/
  components/
    bio/
      bio.jsx
      __tests__/
        bio.test.jsx
```

## Writing Tests

### Basic Component Test

```jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import MyComponent from "../MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });
});
```

### Testing Components with Gatsby's useStaticQuery

For components that use Gatsby's `useStaticQuery`, you need to mock the query:

```jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import Bio from "../bio";

describe("Bio", () => {
  beforeEach(() => {
    const useStaticQuery = jest.spyOn(require("gatsby"), "useStaticQuery");
    useStaticQuery.mockImplementation(() => ({
      site: {
        siteMetadata: {
          description: "Test description",
        },
      },
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders the bio description", () => {
    render(<Bio />);
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });
});
```

### Testing User Interactions

```jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "../Button";

describe("Button", () => {
  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<Button onClick={handleClick}>Click me</Button>);

    await user.click(screen.getByText("Click me"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## Configuration Files

- **`jest.config.js`** - Main Jest configuration
- **`jest-preprocess.js`** - Babel transformer for Jest
- **`jest.setup.js`** - Setup file that runs before tests (imports jest-dom matchers)
- **`__mocks__/gatsby.js`** - Mocks Gatsby modules (Link, graphql, useStaticQuery)
- **`__mocks__/file-mock.js`** - Mocks static file imports

## Available Matchers

Thanks to `@testing-library/jest-dom`, you have access to custom matchers:

- `toBeInTheDocument()`
- `toHaveTextContent(text)`
- `toHaveAttribute(attr, value)`
- `toHaveClass(className)`
- `toBeVisible()`
- `toBeDisabled()`
- And many more...

See the [jest-dom documentation](https://github.com/testing-library/jest-dom) for a complete list.

## Best Practices

1. **Test user behavior, not implementation details** - Focus on what the user sees and does
2. **Use semantic queries** - Prefer `getByRole`, `getByLabelText`, `getByText` over `getByTestId`
3. **Mock external dependencies** - Mock Gatsby queries, API calls, and external modules
4. **Keep tests isolated** - Each test should be independent and not rely on others
5. **Use descriptive test names** - Test names should clearly describe what is being tested

## Troubleshooting

### "Cannot find module" errors

Make sure all dependencies are installed:

```bash
yarn install
```

### Tests fail with "React is not defined"

This is already configured, but if you see this error, ensure `jest-preprocess.js` has the automatic JSX runtime configured.

### Gatsby-specific issues

The `__mocks__/gatsby.js` file provides mocks for common Gatsby modules. If you need to mock additional Gatsby functionality, add it to this file.
