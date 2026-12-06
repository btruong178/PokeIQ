/**
 * @file Previews the PokeIQ landing page.
 * @module storybook/Pages/homepage
 */
import Homepage from 'pages/homepage/Homepage.jsx';

export default {
    title: 'Pages/Homepage',
    component: Homepage,
    parameters: {
        docs: {
            description: {
                component:
                    'Homepage/Landing page for PokeIQ',
            },
        },
    },
};
const className = 'sb-raw-homepage';
/**
 * Landing page with its quiz entry point.
 */
export const Default = () => (
    <div className={className}>
        <Homepage />
    </div>
);