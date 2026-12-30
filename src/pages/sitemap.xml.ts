import type { APIRoute } from 'astro';

/** Alias auf den Sitemap-Index: /sitemap.xml ist der Name, den Crawler und Checker als erstes suchen. */
export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>https://schaureinweb.de/sitemap-0.xml</loc></sitemap>
</sitemapindex>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
