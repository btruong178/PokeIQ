/**
 * @file Previews the shared navigation header.
 * @module storybook/Pages/header
 */
import Header from 'shared/layout/Header.jsx';

export default {
    title: 'Pages/Header',
    complex: Header,
    parameters: {
        docs: {
            description: {
                component:
                    'Header component for PokeIQ',
            },
        },
    },
}

/**
 * Header and navigation links.
 */
export const Default = () => <Header />;