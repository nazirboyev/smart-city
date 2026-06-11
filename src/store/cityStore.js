import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { STARTING_BUDGET, getBuildingDef } from '../constants/buildings'
import { gridKey, isInBounds } from '../constants/grid'
import { getFootprint } from '../utils/buildingHelpers'

const MAX_HISTORY = 50

const createEmptyOccupancy = () => new Map()

const computeStats = (buildings, budget) => {
  let population = 0
  let energy = 0
  let sustainability = 0
  let spent = 0

  for (const building of buildings.values()) {
    const def = getBuildingDef(building.type)
    if (!def) continue
    population += def.population
    energy += def.energy
    sustainability += def.sustainability
    spent += def.cost
  }

  return {
    population,
    energy,
    sustainability,
    budget,
    spent,
    buildingCount: buildings.size,
  }
}

const getOccupiedCells = (buildings) => {
  const occupancy = createEmptyOccupancy()
  for (const building of buildings.values()) {
    const def = getBuildingDef(building.type)
    if (!def) continue
    const { width, depth } = getFootprint(def, building.rotation)
    for (let dx = 0; dx < width; dx++) {
      for (let dz = 0; dz < depth; dz++) {
        occupancy.set(gridKey(building.gridX + dx, building.gridZ + dz), building.id)
      }
    }
  }
  return occupancy
}

const canPlaceAt = (buildings, typeId, gridX, gridZ, rotation, excludeId = null) => {
  const def = getBuildingDef(typeId)
  if (!def) return false

  const { width: w, depth: d } = getFootprint(def, rotation)

  for (let dx = 0; dx < w; dx++) {
    for (let dz = 0; dz < d; dz++) {
      const x = gridX + dx
      const z = gridZ + dz
      if (!isInBounds(x, z)) return false

      for (const building of buildings.values()) {
        if (building.id === excludeId) continue
        const bDef = getBuildingDef(building.type)
        if (!bDef) continue
        const { width: bw, depth: bd } = getFootprint(bDef, building.rotation)
        if (
          x >= building.gridX &&
          x < building.gridX + bw &&
          z >= building.gridZ &&
          z < building.gridZ + bd
        ) {
          return false
        }
      }
    }
  }
  return true
}

let idCounter = 0
const nextId = () => `b-${++idCounter}-${Date.now().toString(36)}`

const snapshot = (state) => ({
  buildings: new Map(state.buildings),
  budget: state.budget,
  selectedId: state.selectedId,
})

const pushHistory = (state) => {
  const history = [...state.history, snapshot(state)].slice(-MAX_HISTORY)
  return { history, future: [] }
}

export const useCityStore = create(
  subscribeWithSelector((set, get) => ({
    buildings: new Map(),
    budget: STARTING_BUDGET,
    selectedId: null,
    history: [],
    future: [],

    getStats: () => computeStats(get().buildings, get().budget),

    getOccupancy: () => getOccupiedCells(get().buildings),

    canPlace: (typeId, gridX, gridZ, rotation = 0) => {
      const def = getBuildingDef(typeId)
      if (!def) return false
      if (get().budget < def.cost) return false
      return canPlaceAt(get().buildings, typeId, gridX, gridZ, rotation)
    },

    placeBuilding: (typeId, gridX, gridZ, rotation = 0) => {
      const def = getBuildingDef(typeId)
      if (!def) return false
      if (!canPlaceAt(get().buildings, typeId, gridX, gridZ, rotation)) return false
      if (get().budget < def.cost) return false

      const id = nextId()
      const building = { id, type: typeId, gridX, gridZ, rotation }

      set((state) => {
        const { history, future } = pushHistory(state)
        const buildings = new Map(state.buildings)
        buildings.set(id, building)
        return {
          buildings,
          budget: state.budget - def.cost,
          selectedId: id,
          history,
          future,
        }
      })
      return true
    },

    removeBuilding: (id) => {
      const building = get().buildings.get(id)
      if (!building) return false
      const def = getBuildingDef(building.type)
      const refund = def ? Math.floor(def.cost * 0.5) : 0

      set((state) => {
        const { history, future } = pushHistory(state)
        const buildings = new Map(state.buildings)
        buildings.delete(id)
        return {
          buildings,
          budget: state.budget + refund,
          selectedId: state.selectedId === id ? null : state.selectedId,
          history,
          future,
        }
      })
      return true
    },

    selectBuilding: (id) => set({ selectedId: id }),

    clearSelection: () => set({ selectedId: null }),

    rotateSelected: () => {
      const { selectedId, buildings } = get()
      if (!selectedId) return
      const building = buildings.get(selectedId)
      if (!building) return
      const nextRotation = (building.rotation + 1) % 4
      if (!canPlaceAt(buildings, building.type, building.gridX, building.gridZ, nextRotation, selectedId)) {
        return
      }
      set((state) => {
        const { history, future } = pushHistory(state)
        const next = new Map(state.buildings)
        next.set(selectedId, { ...building, rotation: nextRotation })
        return { buildings: next, history, future }
      })
    },

    undo: () => {
      const { history, future } = get()
      if (history.length === 0) return
      const previous = history[history.length - 1]
      set({
        buildings: previous.buildings,
        budget: previous.budget,
        selectedId: previous.selectedId,
        history: history.slice(0, -1),
        future: [snapshot(get()), ...future].slice(0, MAX_HISTORY),
      })
    },

    redo: () => {
      const { future, history } = get()
      if (future.length === 0) return
      const next = future[0]
      set({
        buildings: next.buildings,
        budget: next.budget,
        selectedId: next.selectedId,
        history: [...history, snapshot(get())].slice(-MAX_HISTORY),
        future: future.slice(1),
      })
    },

    resetCity: () => {
      set((state) => {
        const { history, future } = pushHistory(state)
        return {
          buildings: new Map(),
          budget: STARTING_BUDGET,
          selectedId: null,
          history,
          future,
        }
      })
    },

    loadCity: (data) => {
      const buildings = new Map()
      for (const b of data.buildings ?? []) {
        buildings.set(b.id, b)
      }
      idCounter = buildings.size
      set({
        buildings,
        budget: data.budget ?? STARTING_BUDGET,
        selectedId: null,
        history: [],
        future: [],
      })
    },

    exportCity: () => {
      const { buildings, budget } = get()
      return {
        version: 1,
        name: 'AI Smart City 2050',
        budget,
        buildings: Array.from(buildings.values()),
      }
    },
  })),
)

export { canPlaceAt }
