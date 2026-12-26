// custom typefaces
import "typeface-montserrat";
import "typeface-merriweather";
// normalize CSS across browsers
import "../src/normalize.css";
// custom CSS styles
import "../src/style.variables.css";
import "../src/style.css";

// Highlighting for code blocks
import "prismjs/themes/prism.css";

import { INITIAL_VIEWPORTS } from "storybook/viewport";
import { sb } from "storybook/test";
import { definePreview } from "@storybook/react-vite";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";

// Use the colocated mock for deterministic metadata in stories and browser tests.
sb.mock(import("../src/hooks/use-site-metadata.js"));

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  initialGlobals: {
    backgrounds: { value: "light" },
    viewport: { value: "ipad", isRotated: false },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        light: {
          name: "light",
          value: "#ffffff",
        },
        dark: {
          name: "dark",
          value: "#333333",
        },
      },
    },
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
});
