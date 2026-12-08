import { z } from 'zod';

export const PROJECT_STATUSES = ['Planned', 'In progress', 'On hold'] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export type Project = {
  id: string;
  name: string;
  summary: string;
  description: string;
  owner: string;
  status: ProjectStatus;
};

export const projectFormSchema = z.object({
  name: z.string().trim().min(3, 'Name must be at least 3 characters'),
  summary: z.string().trim().min(10, 'Summary must be at least 10 characters'),
  description: z
    .string()
    .trim()
    .min(20, 'Description must be at least 20 characters')
    .max(240, 'Description must be at most 240 characters'),
  owner: z.string().trim().min(2, 'Owner must be at least 2 characters'),
  status: z.enum(PROJECT_STATUSES),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

export const DEFAULT_PROJECT_FORM_VALUES: ProjectFormValues = {
  name: '',
  summary: '',
  description: '',
  owner: '',
  status: 'Planned',
};

/**
 * Generates a URL-safe lowercase hyphenated slug from a validated project name.
 */
export function slugifyProjectName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug || 'project';
}
