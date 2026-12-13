import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import hooks from 'eslint-plugin-react-hooks';
import a11y from 'eslint-plugin-jsx-a11y';
import storybook from 'eslint-plugin-storybook';

export default [
    {
        files: ['src/**/*.{js,jsx}', '.storybook/**/*.{js,jsx}'],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        plugins: { react, 'react-hooks': hooks, 'jsx-a11y': a11y },
        settings: { react: { version: 'detect' } },
        rules: {
            ...js.configs.recommended.rules,
            ...react.configs.recommended.rules,
            ...react.configs['jsx-runtime'].rules,
            ...hooks.configs.recommended.rules,
            ...a11y.configs.recommended.rules,
            'react/prop-types': 'off', // Component contracts are documented with JSDoc.
            'no-console': 'error',
        },
    },
    ...storybook.configs['flat/recommended'],
];
