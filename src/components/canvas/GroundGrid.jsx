import { Grid } from '@react-three/drei'
import { GRID } from '../../constants/grid'
import { useUIStore } from '../../store/uiStore'

export function GroundGrid() {
  const showGrid = useUIStore((s) => s.showGrid)
  const mapSize = GRID.SIZE * GRID.CELL

  if (!showGrid) return null

  return (
    <Grid
      args={[mapSize, mapSize]}
      cellSize={GRID.CELL}
      cellThickness={0.6}
      cellColor="#1e3a5f"
      sectionSize={GRID.CELL * 4}
      sectionThickness={1.2}
      sectionColor="#2563eb"
      fadeDistance={80}
      fadeStrength={1.5}
      followCamera={false}
      infiniteGrid={false}
      position={[0, 0.02, 0]}
    />
  )
}
