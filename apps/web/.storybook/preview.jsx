/**
 * @file Applies shared styles, routing, and display defaults to stories.
 * @module StorybookPreview
 */
import 'bootswatch/dist/darkly/bootstrap.min.css';
import 'app/App.css';
import 'styles/storybook-overrides.css';
import { MemoryRouter } from 'react-router-dom';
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

/**
 * Provides browser-like routing for stories without changing the URL.
 */
export const decorators = [
  (Story) => (
    <MemoryRouter>
      <main>
        <Story />
      </main>
    </MemoryRouter>
  ),
];

export default preview;