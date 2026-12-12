/**
 * @file Simulates backend connectivity states without a live API.
 * @module storybook/utilities/Check-Backend
 */
import CheckBackend from "shared/ui/check-backend/CheckBackend.jsx";
import Homepage from "pages/homepage/Homepage.jsx";

export default {
    title: 'Utilities/CheckBackend',
    component: CheckBackend,
    parameters: {
        docs: {
            description: {
                component: 'Shows the app or ServiceDown based on backend health. These stories simulate the backend and require neither a running API nor DynamoDB. For a live check, start the PokeIQ Docker development stack.',
            },
        },
    },
    argTypes: {
        isUp: {
            control: 'boolean',
            description: 'Simulate whether the backend is reachable',
        },
        healthCheck: {
            control: false,
            table: { disable: true },
            description: 'Function to check backend health'
        },
    },
    args: {
        isUp: false,
    },
    render: ({ isUp }) => {
        const healthCheck = () => Promise.resolve(isUp);
        return (
            <CheckBackend healthCheck={healthCheck}>
                <div className="sb-raw-homepage">
                    <Homepage />
                </div>
            </CheckBackend>
        );
    },
};

/**
 * Starts with the backend unavailable. Toggle the control to show the child content.
 */
export const Default = {
    args: { isUp: false },
    parameters: {
        docs: {
            description: {
                story: 'Depending on if healthCheck returns true or false, either the children components(Homepage used as an example) or the ServiceDown component will be rendered.',
            },
        },
    },
};

/**
 * Pending health request and loading indicator.
 */
export const LoadingState = {
    argTypes: {
        isUp: { control: false, table: { disable: true } },
    },
    parameters: {
        docs: {
            description: {
                story: 'Loading spinner appears while checking backend health.',
            },
        },
    },
    render: () => {
        const healthCheck = () => new Promise(() => { });
        return (
            <CheckBackend healthCheck={healthCheck}>
                <div />
            </CheckBackend>
        );
    },
};
