import { useMemo } from 'react'
import { GRID, gridToWorld } from '../../constants/grid'
import { getBuildingDef } from '../../constants/buildings'
import { canPlaceAt, useCityStore } from '../../store/cityStore'
import { useUIStore, TOOLS } from '../../store/uiStore'
import { getOccupiedCells, getWorldTransform } from '../../utils/buildingHelpers'
import { BuildingShape } from './BuildingShape'

export function PlacementPreview() {
  const hoverCell = useUIStore((s) => s.hoverCell)
  const selectedType = useUIStore((s) => s.selectedType)
  const placementRotation = useUIStore((s) => s.placementRotation)
  const activeTool = useUIStore((s) => s.activeTool)
  const buildings = useCityStore((s) => s.buildings)
  const budget = useCityStore((s) => s.budget)

  const def = getBuildingDef(selectedType)

  const preview = useMemo(() => {
    if (activeTool !== TOOLS.BUILD || !hoverCell || !def) return null

    const affordable = budget >= def.cost
    const fits = canPlaceAt(buildings, selectedType, hoverCell.x, hoverCell.z, placementRotation)
    const valid = affordable && fits
    const transform = getWorldTransform(hoverCell.x, hoverCell.z, def, placementRotation)
    const cells = getOccupiedCells(hoverCell.x, hoverCell.z, def, placementRotation)

    return { ...transform, valid, affordable, fits, cells }
  }, [activeTool, hoverCell, def, selectedType, placementRotation, buildings, budget])

  if (!preview || !def) return null

  const invalidColor = !preview.fits ? '#ef4444' : '#f59e0b'
  const ringSize = Math.max(preview.meshW, preview.meshD)

  return (
    <group position={[preview.x, 0, preview.z]}>
      {preview.cells.map((cell) => {
        const { x, z } = gridToWorld(cell.x, cell.z)
        return (
          <mesh
            key={`${cell.x},${cell.z}`}
            position={[x - preview.x, 0.04, z - preview.z]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[GRID.CELL * 0.96, GRID.CELL * 0.96]} />
            <meshBasicMaterial
              color={preview.valid ? '#22d3ee' : invalidColor}
              transparent
              opacity={preview.valid ? 0.3 : 0.45}
            />
          </mesh>
        )
      })}

      <BuildingShape type={selectedType} dims={preview} def={def} ghost />

      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[ringSize * 0.52, ringSize * 0.58, 32]} />
        <meshBasicMaterial
          color={preview.valid ? '#22d3ee' : invalidColor}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  )
}
