import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

import type { Project } from '../features/projects/project';

export const mockProjects: Project[] = [
  {
    id: 'onboarding',
    name: 'Team onboarding',
    summary: 'A checklist for a new developer.',
    description: 'Access, a codebase tour, and a first task.',
    owner: 'Iryna Kovalchuk',
    status: 'In progress',
  },
  {
    id: 'design-tokens',
    name: 'Design tokens audit',
    summary: 'Unify color and spacing tokens across surfaces.',
    description: 'Review light and dark themes across all views.',
    owner: 'Taras Shevchenko',
    status: 'Planned',
  },
  {
    id: 'accessibility-pass',
    name: 'Accessibility audit',
    summary: 'Verify keyboard navigation and screen reader landmarks.',
    description: 'Audit focus management and ARIA labels across dialogs.',
    owner: 'Maksym Melnyk',
    status: 'On hold',
  },
];

export const handlers = [
  http.get('/projects.json', () => HttpResponse.json(mockProjects)),
];

export const server = setupServer(...handlers);
