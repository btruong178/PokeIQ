/**
 * @file Applies shared styles and display defaults to stories.
 * @module StorybookPreview
 */
import 'bootswatch/dist/darkly/bootstrap.min.css';
import 'app/App.css';
import 'styles/storybook-overrides.css';
/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export const decorators = [(Story, context) => context.title === 'PokeIQ/App' ? <Story /> : <main><Story /></main>];

export default preview;
