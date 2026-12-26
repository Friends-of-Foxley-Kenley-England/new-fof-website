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

// Use the colocated mock for deterministic metadata in stories and browser tests.
sb.mock(import("../src/hooks/use-site-metadata.js"));

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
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
    docs: {
      codePanel: true,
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
};

export default preview;
