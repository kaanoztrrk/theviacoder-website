import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://theviacoder.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
