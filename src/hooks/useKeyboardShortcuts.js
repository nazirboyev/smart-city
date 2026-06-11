import { useEffect } from 'react'
import { useCityStore } from '../store/cityStore'
import { useUIStore, TOOLS } from '../store/uiStore'

export function useKeyboardShortcuts() {
  const undo = useCityStore((s) => s.undo)
  const redo = useCityStore((s) => s.redo)
  const removeBuilding = useCityStore((s) => s.removeBuilding)
  const selectedId = useCityStore((s) => s.selectedId)
  const rotateSelected = useCityStore((s) => s.rotateSelected)

  const setTool = useUIStore((s) => s.setTool)
  const rotatePlacement = useUIStore((s) => s.rotatePlacement)
  const toggleGrid = useUIStore((s) => s.toggleGrid)
  const activeTool = useUIStore((s) => s.activeTool)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      const mod = e.ctrlKey || e.metaKey

      if (mod && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
        return
      }
      if ((mod && e.key === 'y') || (mod && e.shiftKey && e.key === 'z')) {
        e.preventDefault()
        redo()
        return
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedId) {
          e.preventDefault()
          removeBuilding(selectedId)
        }
        return
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        if (activeTool === TOOLS.BUILD) rotatePlacement()
        else rotateSelected()
        return
      }
      if (e.key === '1') { setTool(TOOLS.BUILD); return }
      if (e.key === '2') { setTool(TOOLS.SELECT); return }
      if (e.key === '3') { setTool(TOOLS.DEMOLISH); return }
      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault()
        toggleGrid()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    undo,
    redo,
    removeBuilding,
    selectedId,
    rotateSelected,
    setTool,
    rotatePlacement,
    toggleGrid,
    activeTool,
  ])
}
