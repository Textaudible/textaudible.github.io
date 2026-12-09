// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://textaudible.github.io',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep all CSS in files, so the Content Security Policy can stay at style-src 'self'.
    inlineStylesheets: 'never',
  },
  markdown: {
    // The legal documents must render character for character: no curly quotes or dash conversion.
    smartypants: false,
  },
  // Old addresses from the first version of the site. Static pages with a meta refresh, no JavaScript.
  redirects: {
    '/privacy/': '/privacy-policy/',
    '/support/': '/contact/',
    '/contacts/': '/contact/',
  },
  devToolbar: { enabled: false },
});
