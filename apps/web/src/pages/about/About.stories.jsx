/**
 * @file Previews the PokeIQ About page.
 * @module storybook/Pages/about
 */
import About from 'pages/about/About.jsx';

export default {
    title: 'Pages/About',
    component: About,
    parameters: {
        docs: {
            description: {
                component:
                    'About page for PokeIQ',
            },
        },
    },
};
/**
 * About page at its default settings.
 */
export const Default = () => (
    <div className="sb-raw-about">
        <About />
    </div>
);