import { GRID, gridToWorld } from '../constants/grid'

export function getFootprint(def, rotation = 0) {
  const rotated = rotation % 2 !== 0
  return {
    width: rotated ? def.depth : def.width,
    depth: rotated ? def.width : def.depth,
  }
}

export function getWorldTransform(gridX, gridZ, def, rotation = 0) {
  const { width, depth } = getFootprint(def, rotation)
  const { x, z } = gridToWorld(gridX, gridZ)
  const offsetX = ((width - 1) * GRID.CELL) / 2
  const offsetZ = ((depth - 1) * GRID.CELL) / 2

  return {
    x: x + offsetX,
    z: z + offsetZ,
    width,
    depth,
    meshW: width * GRID.CELL * 0.92,
    meshD: depth * GRID.CELL * 0.92,
    height: def.height,
  }
}

export function getOccupiedCells(gridX, gridZ, def, rotation = 0) {
  const { width, depth } = getFootprint(def, rotation)
  const cells = []
  for (let dx = 0; dx < width; dx++) {
    for (let dz = 0; dz < depth; dz++) {
      cells.push({ x: gridX + dx, z: gridZ + dz })
    }
  }
  return cells
}
