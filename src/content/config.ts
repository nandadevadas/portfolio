import { defineCollection, z, type CollectionEntry } from 'astro:content';

const artifactSchema = z.object({
  title: z.string(),
  course: z.array(z.enum(['Grade 8', 'SNC1W', 'SNC2D', 'SBI3U', 'SBI4U'])),
  strand: z.array(z.string()),
  grade: z.number().int(),
  pedagogy: z.array(z.enum(['DI', 'Inquiry', 'Phenomenon', 'UDL', 'PBL'])),
  assessmentType: z.enum(['For', 'As', 'Of']),
  impact: z.string(),
  tags: z.array(z.string()).optional(),
  coverImage: z.string()
});

const artifacts = defineCollection({
  type: 'content',
  schema: artifactSchema
});

export const collections = {
  artifacts
};

export type ArtifactEntry = CollectionEntry<'artifacts'>;
export type ArtifactFrontmatter = z.infer<typeof artifactSchema>;
