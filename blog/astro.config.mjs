import { defineConfig } from 'astro/config';

// If you deploy to <username>.github.io, keep base as '/'.
// If you deploy to <username>.github.io/repo-name, set base to '/repo-name'.
export default defineConfig({
  site: 'https://your-username.github.io',
  base: '/',
});
