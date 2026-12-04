/**
 * @file Previews the fallback shown when the backend is unavailable.
 * @module storybook/utilities/Service-Down
 */
import ServiceDown from "shared/ui/service-down/ServiceDown.jsx";

export default {
    title: 'Utilities/Service Down',
    component: ServiceDown,
    parameters: {
        docs: {
            description: {
                component: 'Component to display when backend is down.',
            },
        },
    },
};

/**
 * Service-unavailable view.
 */
export const Default = () => <ServiceDown />;