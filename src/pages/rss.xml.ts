import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET({ site }: APIContext) {
  const baseUrl = site ?? new URL('https://example.com');
  const artifacts = await getCollection('artifacts');

  const items = artifacts
    .map((entry) => {
      const url = new URL(`/artifacts/${entry.slug}`, baseUrl).href;
      return `    <item>\n      <title><![CDATA[${entry.data.title}]]></title>\n      <link>${url}</link>\n      <guid>${url}</guid>\n      <description><![CDATA[${entry.data.impact}]]></description>\n      <category>${entry.data.course.join(', ')}</category>\n    </item>`;
    })
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Nanda Science Artifacts</title>\n    <link>${baseUrl.href}</link>\n    <description>Updates on new biology and science learning artifacts.</description>\n    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${items}\n  </channel>\n</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8'
    }
  });
}
