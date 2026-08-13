import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = repository && !repository.endsWith('.github.io') ? `/${repository}` : '/';

export default defineConfig({
  output: 'static',
  base,
  build: { format: 'directory' },
  vite: { build: { sourcemap: false } }
});
