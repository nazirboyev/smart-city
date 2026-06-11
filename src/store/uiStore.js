import { create } from 'zustand'

export const TOOLS = {
  BUILD: 'build',
  SELECT: 'select',
  DEMOLISH: 'demolish',
}

export const useUIStore = create((set) => ({
  activeTool: TOOLS.BUILD,
  selectedType: 'house',
  placementRotation: 0,
  hoverCell: null,
  showGrid: true,
  showStats: true,
  isPanelOpen: true,
  cameraPreset: 'default',

  setTool: (activeTool) => set({ activeTool }),
  setSelectedType: (selectedType) =>
    set({ selectedType, activeTool: TOOLS.BUILD, placementRotation: 0 }),
  setPlacementRotation: (placementRotation) => set({ placementRotation }),
  rotatePlacement: () =>
    set((s) => ({ placementRotation: (s.placementRotation + 1) % 4 })),
  setHoverCell: (hoverCell) => set({ hoverCell }),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleStats: () => set((s) => ({ showStats: !s.showStats })),
  togglePanel: () => set((s) => ({ isPanelOpen: !s.isPanelOpen })),
  setCameraPreset: (cameraPreset) => set({ cameraPreset }),
}))
