import { useCallback } from 'react'
import { GRID, worldToGrid, isInBounds } from '../../constants/grid'
import { useCityStore } from '../../store/cityStore'
import { useUIStore, TOOLS } from '../../store/uiStore'

export function GroundPlane() {
  const setHoverCell = useUIStore((s) => s.setHoverCell)
  const activeTool = useUIStore((s) => s.activeTool)
  const selectedType = useUIStore((s) => s.selectedType)
  const placementRotation = useUIStore((s) => s.placementRotation)
  const placeBuilding = useCityStore((s) => s.placeBuilding)
  const clearSelection = useCityStore((s) => s.clearSelection)
  const selectBuilding = useCityStore((s) => s.selectBuilding)
  const getOccupancy = useCityStore((s) => s.getOccupancy)

  const mapSize = GRID.SIZE * GRID.CELL

  const handlePointerMove = useCallback(
    (e) => {
      e.stopPropagation()
      const { x, z } = worldToGrid(e.point.x, e.point.z)
      if (isInBounds(x, z)) {
        setHoverCell({ x, z })
      } else {
        setHoverCell(null)
      }
    },
    [setHoverCell],
  )

  const handlePointerLeave = useCallback(() => {
    setHoverCell(null)
  }, [setHoverCell])

  const handleClick = useCallback(
    (e) => {
      e.stopPropagation()
      const { x, z } = worldToGrid(e.point.x, e.point.z)
      if (!isInBounds(x, z)) return

      if (activeTool === TOOLS.BUILD) {
        const placed = placeBuilding(selectedType, x, z, placementRotation)
        if (!placed) return
        return
      }

      if (activeTool === TOOLS.SELECT) {
        const occupancy = getOccupancy()
        const key = `${x},${z}`
        const buildingId = occupancy.get(key)
        if (buildingId) selectBuilding(buildingId)
        else clearSelection()
        return
      }

      if (activeTool === TOOLS.DEMOLISH) {
        const occupancy = getOccupancy()
        const buildingId = occupancy.get(`${x},${z}`)
        if (buildingId) useCityStore.getState().removeBuilding(buildingId)
      }
    },
    [
      activeTool,
      selectedType,
      placementRotation,
      placeBuilding,
      clearSelection,
      selectBuilding,
      getOccupancy,
    ],
  )

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      receiveShadow
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      <planeGeometry args={[mapSize, mapSize]} />
      <meshStandardMaterial color="#0f172a" roughness={0.95} metalness={0.05} />
    </mesh>
  )
}
