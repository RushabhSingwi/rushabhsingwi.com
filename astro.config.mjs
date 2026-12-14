// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rushabhsingwi.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  // GitHub Pages can't redirect server-side, so /cal is a page that forwards to Calendly.
  redirects: { '/cal': 'https://calendly.com/rushabh-ravi/30min' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/cal') })],
  image: {
    // Responsive images get srcset/sizes; we pass explicit widths per photo.
    responsiveStyles: false,
  },
  devToolbar: { enabled: false },
});
