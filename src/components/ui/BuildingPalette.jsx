import { BUILDING_LIST } from '../../constants/buildings'
import { useUIStore } from '../../store/uiStore'
import { useCityStore } from '../../store/cityStore'

export function BuildingPalette() {
  const selectedType = useUIStore((s) => s.selectedType)
  const setSelectedType = useUIStore((s) => s.setSelectedType)
  const budget = useCityStore((s) => s.budget)

  return (
    <div className="flex w-72 flex-col gap-3 rounded-xl border border-slate-700/60 bg-surface-800/90 p-4 backdrop-blur-md">
      <div>
        <h2 className="text-sm font-semibold text-slate-200">Building Palette</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Click grid to place · R to rotate · Del to remove
        </p>
      </div>

      <div className="flex max-h-[calc(100vh-280px)] flex-col gap-2 overflow-y-auto pr-1">
        {BUILDING_LIST.map((building) => {
          const affordable = budget >= building.cost
          const isSelected = selectedType === building.id

          return (
            <button
              key={building.id}
              type="button"
              disabled={!affordable}
              onClick={() => setSelectedType(building.id)}
              className={`group flex items-start gap-3 rounded-lg border p-3 text-left transition-all ${
                isSelected
                  ? 'border-accent-cyan/50 bg-accent-cyan/10 ring-1 ring-accent-cyan/30'
                  : affordable
                    ? 'border-slate-700/60 bg-surface-700/40 hover:border-slate-600 hover:bg-surface-700/70'
                    : 'cursor-not-allowed border-slate-800 bg-surface-900/40 opacity-50'
              }`}
            >
              <span className="text-2xl">{building.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-slate-200">
                    {building.name}
                  </span>
                  <span
                    className="shrink-0 font-mono text-xs"
                    style={{ color: building.color }}
                  >
                    ${building.cost}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                  {building.description}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-2 text-[10px] text-slate-500">
                  <span>{building.width}×{building.depth} tiles</span>
                  {building.population > 0 && <span>👥 {building.population}</span>}
                  {building.energy !== 0 && (
                    <span className={building.energy > 0 ? 'text-emerald-400' : 'text-amber-400'}>
                      ⚡ {building.energy > 0 ? '+' : ''}{building.energy} MW
                    </span>
                  )}
                  <span className="text-violet-400">🌿 +{building.sustainability}</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
