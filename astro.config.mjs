
// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://finavit.com',
  base: '/blog',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      serialize(item) {
        if (item.url === 'https://finavit.com/blog/') {
          item.url = 'https://finavit.com/blog';
        }
        return item;
      },
    }),
  ],
});
