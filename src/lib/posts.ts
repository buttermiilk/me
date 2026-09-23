import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || (a.data.order ?? 0) - (b.data.order ?? 0));
}

export function postSlug(id: string) {
  return id.endsWith('/index') ? id.slice(0, -'/index'.length) : id;
}

export function postHref(id: string) {
  return `/blog/${postSlug(id)}/`;
}

export function isSubpost(id: string) {
  return postSlug(id).includes('/');
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}
