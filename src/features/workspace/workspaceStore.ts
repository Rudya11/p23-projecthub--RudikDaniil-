import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ProjectStatus } from '../projects/project';

export type StatusFilter = 'All projects' | ProjectStatus;
export type ViewMode = 'grid' | 'compact';

export type WorkspaceState = {
  statusFilter: StatusFilter;
  favoriteIds: string[];
  favoritesOnly: boolean;
  viewMode: ViewMode;
};

type WorkspaceActions = {
  setStatusFilter: (statusFilter: StatusFilter) => void;
  toggleFavorite: (projectId: string) => void;
  toggleFavoritesOnly: () => void;
  setViewMode: (viewMode: ViewMode) => void;
  resetWorkspace: () => void;
};

export type WorkspaceStore = WorkspaceState & WorkspaceActions;

export const initialWorkspaceState: WorkspaceState = {
  statusFilter: 'All projects',
  favoriteIds: [],
  favoritesOnly: false,
  viewMode: 'grid',
};

export const useWorkspaceStore = create<WorkspaceStore>()(
  persist(
    (set) => ({
      ...initialWorkspaceState,
      setStatusFilter: (statusFilter) => set({ statusFilter }),
      toggleFavorite: (projectId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(projectId)
            ? state.favoriteIds.filter((id) => id !== projectId)
            : [...state.favoriteIds, projectId],
        })),
      toggleFavoritesOnly: () =>
        set((state) => ({ favoritesOnly: !state.favoritesOnly })),
      setViewMode: (viewMode) => set({ viewMode }),
      resetWorkspace: () => set(initialWorkspaceState),
    }),
    {
      name: 'projecthub-workspace',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        statusFilter: state.statusFilter,
        favoriteIds: state.favoriteIds,
        favoritesOnly: state.favoritesOnly,
        viewMode: state.viewMode,
      }),
    },
  ),
);
