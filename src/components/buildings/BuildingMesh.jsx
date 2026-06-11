import { memo, useMemo } from 'react'
import { getBuildingDef } from '../../constants/buildings'
import { getWorldTransform } from '../../utils/buildingHelpers'
import { BuildingShape } from './BuildingShape'

function BuildingMeshInner({ building, isSelected, onClick }) {
  const def = getBuildingDef(building.type)

  const transform = useMemo(
    () => (def ? getWorldTransform(building.gridX, building.gridZ, def, building.rotation) : null),
    [def, building.gridX, building.gridZ, building.rotation],
  )

  if (!def || !transform) return null

  const ringSize = Math.max(transform.meshW, transform.meshD)

  return (
    <group
      position={[transform.x, 0, transform.z]}
      onClick={(e) => {
        e.stopPropagation()
        onClick?.(building.id)
      }}
    >
      <BuildingShape
        type={building.type}
        dims={transform}
        def={def}
        isSelected={isSelected}
      />

      {isSelected && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringSize * 0.55, ringSize * 0.62, 32]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.9} />
        </mesh>
      )}
    </group>
  )
}

export const BuildingMesh = memo(BuildingMeshInner)
