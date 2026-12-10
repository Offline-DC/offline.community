// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Astro builds a fully static site by default (output: 'static'),
// which is exactly what we want — every page is rendered to plain
// HTML at build time, including the cohort data fetched from the Sheet.
export default defineConfig({
  // The production URL. Astro uses this to build absolute links,
  // the canonical URL in BaseLayout, and the sitemap, so they point at
  // the live domain instead of localhost.
  site: 'https://offline.community',

  // Every page is built as a folder with an index.html inside
  // (src/pages/diy.astro → dist/diy/index.html). GitHub Pages serves a
  // folder at its address WITH the trailing slash and answers the
  // slash-less address (/diy) with a 301 redirect to /diy/. Google Search
  // Console was listing those redirects as "Page with redirect" and some
  // pages as duplicates, so the site now treats the slash version as the
  // one real address: 'always' makes `astro dev` behave the same way, and
  // every internal link in src/ is written with the trailing slash.
  trailingSlash: 'always',

  // Addresses the old offline.community site (the React app that became
  // dumb.co, repo Offline-DC/public-website) answered. They still get
  // traffic — old texts and emails from the backend link to them — and
  // were 404ing. For a static site Astro writes each of these as a tiny
  // page that sends the browser on at once (a meta refresh, which Google
  // treats as a permanent redirect).
  redirects: {
    '/phone': 'https://dumb.co/shop',
    '/setup': 'https://dumb.co/faq',
    '/support': 'https://dumb.co/contact',
    // the "thank you, give us feedback" button in the backend's operations
    // emails points here; there is no feedback page any more, so it goes to
    // dumb.co's contact page until the emails get a better link
    '/feedback': 'https://dumb.co/contact',
  },

  // Writes dist/sitemap-index.xml (+ sitemap-0.xml) listing every page,
  // so Google finds them all from one place. public/robots.txt points at it.
  // The redirect pages above are left out: they aren't pages of this site.
  integrations: [
    sitemap({
      filter: (page) => !['/phone/', '/setup/', '/support/', '/feedback/'].includes(new URL(page).pathname),
    }),
  ],
});
