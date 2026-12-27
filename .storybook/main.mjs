import { fileURLToPath } from "node:url";
import { defineMain } from "@storybook/react-vite/node";

const gatsbyMock = fileURLToPath(new URL("./gatsby-mock.jsx", import.meta.url));

export default defineMain({
  stories: [
    "../src/components/**/*.stories.@(js|jsx|ts|tsx)",
    "./pages/**/*.stories.@(js|jsx|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },

  // Static assets configuration
  staticDirs: ["../src/images"],

  // Vite configuration
  viteFinal: config => {
    return {
      ...config,
      base: process.env.NODE_ENV === "storybook" ? "/new-fof-website/" : "/",
      define: {
        ...config.define,
        global: "globalThis",
        __PATH_PREFIX__: JSON.stringify(""),
        "process.env.GATSBY_MAPLIBRE_API_KEY": JSON.stringify(
          process.env.GATSBY_MAPLIBRE_API_KEY || "",
        ),
      },
      css: {
        ...config.css,
        modules: {
          ...config.css?.modules,
          localsConvention: "camelCaseOnly",
        },
      },
      resolve: {
        ...config.resolve,
        alias: {
          ...config.resolve?.alias,
          gatsby: gatsbyMock,
          "gatsby-plugin-image": gatsbyMock,
        },
      },
    };
  },
});
