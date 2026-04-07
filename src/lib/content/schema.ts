import { z } from 'zod';

const baseSchema = {
  title: z.string().min(1),
  summary: z.string().min(1),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false)
};

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1)
});

export const noteSchema = z.object({
  ...baseSchema,
  date: z.string().min(1),
  project: z.string().min(1).optional()
});

export const essaySchema = z.object({
  ...baseSchema,
  date: z.string().min(1),
  cover: z.string().min(1).optional(),
  series: z.string().min(1).optional(),
  project: z.string().min(1).optional()
});

export const projectSchema = z.object({
  ...baseSchema,
  status: z.enum(['active', 'paused', 'archived']),
  startedAt: z.string().min(1),
  updatedAt: z.string().min(1),
  featured: z.boolean().default(false),
  links: z.array(linkSchema).default([])
});

export const pageSchema = z.object({
  ...baseSchema
});

export function normalizeTags(tags: string[]) {
  return tags.map((tag) => tag.trim()).filter(Boolean);
}
