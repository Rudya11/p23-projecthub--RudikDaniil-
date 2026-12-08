import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { useWorkspaceStore } from '../features/workspace/workspaceStore';
import { server } from './server';

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
  sessionStorage.clear();
  localStorage.clear();
  useWorkspaceStore.getState().resetWorkspace();
  window.history.replaceState({}, '', '/');
});

afterAll(() => {
  server.close();
});
