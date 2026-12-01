// Google için site haritası: her sayfa TR + EN karşılığıyla (hreflang).
import { routes } from '../data/site';

const site = 'https://theviacoder.com';
const extra = ['/jarly/', '/zeroly/', '/pennyroom/', '/portfolio/'];

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const pairs = Object.values(routes);
  const urls = pairs.flatMap((r) =>
    (['tr', 'en'] as const).map((l) => `  <url>
    <loc>${site}${r[l]}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="tr" href="${site}${r.tr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${site}${r.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${r.tr}"/>
  </url>`),
  );
  const rest = extra.map((p) => `  <url>\n    <loc>${site}${p}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...urls, ...rest].join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
