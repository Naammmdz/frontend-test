import { create } from 'zustand';
import { Id } from '../../convex/_generated/dataModel';

interface UIState {
  isTaskSidebarOpen: boolean;
  isAISidebarOpen: boolean;
  activeDocId: Id<'docs'> | null;
  isDocPanelOpen: () => boolean;
  actions: {
    openTaskSidebar: () => void;
    openAISidebar: () => void;
    closeSidebars: () => void;
    openDocPanel: (docId: Id<'docs'>) => void;
    closeDocPanel: () => void;
  };
}

const useUIStore = create<UIState>((set, get) => ({
  isTaskSidebarOpen: true,
  isAISidebarOpen: false,
  activeDocId: null,
  isDocPanelOpen: () => get().activeDocId !== null,
  actions: {
    openTaskSidebar: () => set({ isTaskSidebarOpen: true }),
    openAISidebar: () => set({ isAISidebarOpen: true }),
    closeSidebars: () => set({ isTaskSidebarOpen: false, isAISidebarOpen: false }),
    openDocPanel: (docId) => set({ activeDocId: docId }),
    closeDocPanel: () => set({ activeDocId: null }),
  },
}));

export const useUIState = () => useUIStore((state) => state);
export const useUIActions = () => useUIStore((state) => state.actions);
