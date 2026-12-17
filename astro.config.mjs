import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Static site — builds to ./dist, deployed to Cloudflare Pages.
export default defineConfig({
  site: 'https://vamikadigital.com',
  integrations: [tailwind()],
});
