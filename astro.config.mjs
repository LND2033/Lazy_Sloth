import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lazysloth.de',
  output: 'static',
  base: '/',
  build: { format: 'directory' },
  vite: { build: { sourcemap: false } }
});
