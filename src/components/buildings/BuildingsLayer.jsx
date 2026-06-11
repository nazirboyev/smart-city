import { useCallback } from 'react'
import { useCityStore } from '../../store/cityStore'
import { useUIStore, TOOLS } from '../../store/uiStore'
import { BuildingMesh } from './BuildingMesh'

export function BuildingsLayer() {
  const buildings = useCityStore((s) => s.buildings)
  const selectedId = useCityStore((s) => s.selectedId)
  const selectBuilding = useCityStore((s) => s.selectBuilding)
  const removeBuilding = useCityStore((s) => s.removeBuilding)
  const activeTool = useUIStore((s) => s.activeTool)

  const handleClick = useCallback(
    (id) => {
      if (activeTool === TOOLS.DEMOLISH) {
        removeBuilding(id)
        return
      }
      selectBuilding(id)
      if (activeTool === TOOLS.BUILD) {
        useUIStore.getState().setTool(TOOLS.SELECT)
      }
    },
    [activeTool, selectBuilding, removeBuilding],
  )

  return (
    <group>
      {Array.from(buildings.values()).map((building) => (
        <BuildingMesh
          key={building.id}
          building={building}
          isSelected={building.id === selectedId}
          onClick={handleClick}
        />
      ))}
    </group>
  )
}
