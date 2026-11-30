import { getCollection } from 'astro:content';

export async function loadSoftware() {
	const entries = await getCollection('software');
	return entries.sort((a, b) => a.data.order - b.data.order);
}
