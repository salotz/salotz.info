import { getCollection, type CollectionEntry } from 'astro:content';

export function showDrafts(): boolean {
	return process.env.SHOW_DRAFTS === '1';
}

export function includePost(data: CollectionEntry<'blog'>['data']): boolean {
	return !data.draft || showDrafts();
}

export async function loadBlogPosts() {
	const posts = await getCollection('blog', ({ data }) => includePost(data));
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
