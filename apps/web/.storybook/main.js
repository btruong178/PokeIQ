/**
 * @file Configures Storybook to discover stories and serve frontend static assets.
 * @module StorybookConfig
 */
/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [

    "@storybook/addon-a11y",
    "@storybook/addon-docs"

  ],
  "framework": "@storybook/react-vite",
  "staticDirs": [
    "../public"
  ]
};
export default config;