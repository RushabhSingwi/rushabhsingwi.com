// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rushabhsingwi.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap()],
  image: {
    // Responsive images get srcset/sizes; we pass explicit widths per photo.
    responsiveStyles: false,
  },
  devToolbar: { enabled: false },
});
