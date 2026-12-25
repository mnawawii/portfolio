// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://mnawawii.github.io',
  base: '/bioinfo-portfolio',
  vite: {
    plugins: [tailwindcss()]
  }
});