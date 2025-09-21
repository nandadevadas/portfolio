import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

const staticPages = [
  '',
  'philosophy',
  'units',
  'assessment',
  'classroom',
  'student-support',
  'ontario-curriculum',
  'collaboration-pd',
  'parent-communication',
  'resume',
  'contact'
];

export async function GET({ site }: APIContext) {
  const baseUrl = site ?? new URL('https://example.com');
  const artifacts = await getCollection('artifacts');

  const urls = [
    ...staticPages.map((path) => new URL(`/${path}`.replace('//', '/'), baseUrl)),
    ...artifacts.map((entry) => new URL(`/artifacts/${entry.slug}`, baseUrl))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((url) => `  <url><loc>${url.href}</loc></url>`)
      .join('\n') +
    `\n</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml'
    }
  });
}
