import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
  { ignores: ['dist/', '.out/', 'node_modules/'] },
  js.configs.recommended,
  ...svelte.configs.recommended,
  prettier,
  ...svelte.configs.prettier,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        // Injected at build time by `define` in vite.config.js.
        T_PHONE: 'readonly',
        T_MAIL: 'readonly',
      },
    },
  },
  {
    files: ['*.config.js', '.storybook/**/*.js'],
    languageOptions: { globals: globals.node },
  },
];
