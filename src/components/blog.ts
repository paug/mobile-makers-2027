// Blog helpers: posts are keyed "<lang>/<slug>" by the glob loader in content.config.ts.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/copy';

export type Post = CollectionEntry<'blog'>;

export const blogHome = (lang: Lang) => (lang === 'fr' ? '/blog/' : '/en/blog/');
export const postSlug = (post: Post) => post.id.split('/')[1];
export const postHref = (lang: Lang, slug: string) => blogHome(lang) + slug + '/';

// Newest first.
export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', (p) => p.id.startsWith(lang + '/'));
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// RSS 2.0 feed of one language, served at /rss.xml (fr) and /en/rss.xml (en).
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export async function rssResponse(lang: Lang, site: URL | undefined) {
  const origin = site!.origin;
  const posts = await getPosts(lang);
  const meta = lang === 'fr'
    ? { title: 'Blog Mobile Makers', description: "Les actualités de Mobile Makers 2027, la conférence Android et Flutter à Paris." }
    : { title: 'Mobile Makers blog', description: 'News from Mobile Makers 2027, the Android and Flutter conference in Paris.' };
  const feed = lang === 'fr' ? '/rss.xml' : '/en/rss.xml';
  const items = posts.map((p) => {
    const url = origin + postHref(lang, postSlug(p));
    return `<item><title>${xml(p.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${xml(p.data.description)}</description><pubDate>${p.data.date.toUTCString()}</pubDate></item>`;
  }).join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${xml(meta.title)}</title><link>${origin + blogHome(lang)}</link><description>${xml(meta.description)}</description><language>${lang}</language><atom:link href="${origin + feed}" rel="self" type="application/rss+xml"/>${posts[0] ? `<lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>` : ''}${items}</channel></rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

// Reading time in minutes at 220 words a minute, at least 1.
export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 220));

export const formatDate = (lang: Lang, date: Date) =>
  new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { dateStyle: 'long', timeZone: 'Europe/Paris' }).format(date);
