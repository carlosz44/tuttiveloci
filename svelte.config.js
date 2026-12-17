import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  // Runs component <style> blocks through Vite, so Tailwind's @apply works.
  preprocess: vitePreprocess(),
};
