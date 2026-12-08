import { queryOptions } from '@tanstack/react-query';

import type { Project } from './project';

/**
 * Fetches the ProjectHub catalog from the static JSON endpoint.
 */
export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch('/projects.json');

  if (!response.ok) {
    throw new Error(`Failed to load projects (${response.status})`);
  }

  return (await response.json()) as Project[];
}

export const projectsQuery = queryOptions({
  queryKey: ['projects'],
  queryFn: fetchProjects,
  staleTime: 60_000,
});
