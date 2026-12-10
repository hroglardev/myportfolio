import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lucas-cubile.vercel.app',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'it'],
    routing: { prefixDefaultLocale: false }
  }
});
