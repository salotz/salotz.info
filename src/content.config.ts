import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.mdoc' }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(''),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.mdoc' }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(''),
		pubDate: z.coerce.date().optional(),
	}),
});

const section = z.object({
	title: z.string(),
	description: z.string().default(''),
	order: z.number(),
});

const software = defineCollection({
	loader: glob({ base: './src/content/software', pattern: '**/*.mdoc' }),
	schema: section,
});

export const collections = { blog, pages, software };
