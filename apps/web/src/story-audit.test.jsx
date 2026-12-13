/** Render every story with its decorators and run its interaction assertions. */
import { composeStories, setProjectAnnotations } from '@storybook/react-vite';
import { afterEach, expect, test, vi } from 'vitest';
import { MOBILE_QUERY } from './shared/hooks/use-is-mobile.js';
import * as preview from '../.storybook/preview.jsx';

setProjectAnnotations(preview);
afterEach(() => vi.unstubAllGlobals());

const modules = import.meta.glob('./**/*.stories.jsx', { eager: true });
for (const [file, stories] of Object.entries(modules)) {
    for (const [name, Story] of Object.entries(composeStories(stories))) {
        test(`${file} / ${name}`, async () => {
            // jsdom has no media queries. Mirror the viewport used by the mobile stories.
            const mobile = stories[name].globals?.viewport?.value === 'mobile1';
            vi.stubGlobal('matchMedia', query => ({
                matches: mobile && query === MOBILE_QUERY,
                addEventListener() {},
                removeEventListener() {},
            }));
            await Story.run();
            expect(document.body).not.toBeEmptyDOMElement();
            expect(Boolean(document.querySelector('.zone-type-picker'))).toBe(mobile);
        });
    }
}
