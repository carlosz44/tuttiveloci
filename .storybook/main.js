/** @type { import('@storybook/svelte-vite').StorybookConfig } */
export default {
  stories: ['../storybook/stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/svelte-vite',
    options: {},
  },
  viteFinal: config => ({
    ...config,
    build: {
      ...config.build,
      // Storybook's own preview, docs and axe (a11y) bundles are ~1 MB each;
      // they are not app code, so don't warn about them.
      chunkSizeWarningLimit: 1024,
    },
  }),
};
