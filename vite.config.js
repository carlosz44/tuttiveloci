import { defineConfig, loadEnv } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  // Load every variable from .env files and the shell (not only VITE_*), so
  // T_PHONE and T_MAIL keep working locally and in the Netlify settings.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [tailwindcss(), svelte()],
    define: {
      T_PHONE: JSON.stringify(env.T_PHONE ?? ''),
      T_MAIL: JSON.stringify(env.T_MAIL ?? ''),
    },
  };
});
