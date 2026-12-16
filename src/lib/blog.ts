import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_CATEGORIES } from '../data/site';

export type BlogPost = CollectionEntry<'blog'>;

export function slugifyTerm(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categoryToSlug(categoryName: string): string {
  const found = BLOG_CATEGORIES.find((c) => c.name.toLowerCase() === categoryName.toLowerCase());
  return found ? found.slug : slugifyTerm(categoryName);
}

export async function getSortedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => {
    const modDiff = b.data.dateModified.localeCompare(a.data.dateModified);
    if (modDiff !== 0) return modDiff;
    return a.id.localeCompare(b.id);
  });
}

export function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export const POSTS_PER_PAGE = 12;
