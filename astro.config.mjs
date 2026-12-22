// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { LEGAL_PAGES } from './src/i18n/model.ts';
import { SITE_URL } from './src/config.ts';

const site = SITE_URL;
// Astro does not hash is:inline scripts, so the language redirect (inlined by Layout.astro from this same file)
// is hashed here to be allowed by script-src.
/** @type {`sha256-${string}`} */
const langRedirectHash = `sha256-${
  createHash('sha256').update(readFileSync('./src/scripts/lang-redirect.js', 'utf8')).digest('base64')
}`;

// The legal pages have a different slug per language, so the sitemap integration cannot pair them
// by prefix the way it pairs / and /en/. This maps each legal URL to its fr/en alternates.
/** @type {Record<string, { lang: string; url: string }[]>} */
const legalAlternates = Object.fromEntries(
  /** @type {(keyof typeof LEGAL_PAGES.fr)[]} */ (Object.keys(LEGAL_PAGES.fr)).flatMap((key) => {
    const links = [
      { lang: 'fr', url: site + LEGAL_PAGES.fr[key] },
      { lang: 'en', url: site + LEGAL_PAGES.en[key] },
    ];
    return links.map((l) => [l.url, links]);
  }),
);

export default defineConfig({
  site,
  // Scope component styles with a class instead of a data-astro-cid attribute: same specificity, shorter markup.
  scopedStyleStrategy: 'class',
  // Never inline scripts into the HTML: pages and languages share the same bundles, so as separate
  // files they are cached once, while inline copies would weigh on every uncached HTML response.
  vite: { build: { assetsInlineLimit: 0 } },
  security: {
    // Astro adds a <meta http-equiv="Content-Security-Policy"> with sha256 hashes of every bundled and inline script and style.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { hashes: [langRedirectHash] },
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Same language codes as the hreflang tags in Layout.astro.
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en' } },
      // The design system page is English-only reference material: kept out of search results.
      filter: (page) => !page.endsWith('/brand/'),
      serialize: (item) => ({ ...item, links: item.links ?? legalAlternates[item.url] }),
    }),
  ],
});
