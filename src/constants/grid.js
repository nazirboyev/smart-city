export const GRID = {
  SIZE: 48,
  CELL: 2,
  HALF: 24,
}

export const MAP_BOUNDS = {
  minX: -GRID.HALF,
  maxX: GRID.HALF - 1,
  minZ: -GRID.HALF,
  maxZ: GRID.HALF - 1,
}

export const worldToGrid = (x, z) => ({
  x: Math.floor(x / GRID.CELL + GRID.HALF),
  z: Math.floor(z / GRID.CELL + GRID.HALF),
})

export const gridToWorld = (x, z) => ({
  x: (x - GRID.HALF) * GRID.CELL + GRID.CELL / 2,
  z: (z - GRID.HALF) * GRID.CELL + GRID.CELL / 2,
})

export const isInBounds = (x, z) =>
  x >= MAP_BOUNDS.minX &&
  x <= MAP_BOUNDS.maxX &&
  z >= MAP_BOUNDS.minZ &&
  z <= MAP_BOUNDS.maxZ

export const gridKey = (x, z) => `${x},${z}`
