/**
 * @file Previews reusable error overlays across user flows.
 * @module storybook/utilities/Error-Modal
 */
import ErrorModal from "shared/ui/error-modal/ErrorModal.jsx";
import Homepage from "pages/homepage/Homepage.jsx";
import About from "pages/about/About.jsx";

export default {
    title: 'Utilities/Error Modal',
    component: ErrorModal,
    parameters: {
        docs: {
            description: {
                component: 'Component to display error messages.',
            },
        },
    },
};

/**
 * Default error message and dismissal control.
 */
export const Default = {
    args: {
        message: 'Error message Here',
    },
    render: ({ message }) => <ErrorModal message={message} />,
};

/**
 * Error message for the homepage.
 */
export const HomepageError = {
    args: {
        message: 'Error message Here',
    },
    render: ({ message }) => <div className="sb-raw-homepage"><Homepage /><ErrorModal message={message} /></div>,
}
/**
 * Error message for the About page.
 */
export const AboutPageError = {
    args: {
        message: 'Error message Here',
    },
    render: ({ message }) => <div className="sb-raw-about"><About /><ErrorModal message={message} /></div>,
}