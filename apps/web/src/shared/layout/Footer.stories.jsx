/**
 * @file Previews the shared site footer.
 * @module storybook/Pages/footer
 */
import Footer from 'shared/layout/Footer.jsx';

export default {
    title: 'Pages/Footer',
    component: Footer,
    parameters: {
        docs: {
            description: {
                component:
                    'Footer component for PokeIQ',
            },
        },
    },
}
const className = 'sb-bottom-footer';
/**
 * Footer with its standard links.
 */
export const Default = () => (
    <div className={className}>
        <Footer />
    </div>
);