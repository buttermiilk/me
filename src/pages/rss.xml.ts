import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, isSubpost, postHref } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = (await getPublishedPosts()).filter((post) => !isSubpost(post.id));
  return rss({
    title: "rin's notes",
    description: 'Projects, ideas, and other notes from Rin.',
    site: context.site ?? new URL('https://example.com'),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postHref(post.id),
    })),
  });
}
