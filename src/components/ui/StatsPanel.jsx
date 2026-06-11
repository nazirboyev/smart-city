import { useMemo } from 'react'
import { useCityStore } from '../../store/cityStore'
import { getBuildingDef } from '../../constants/buildings'

function StatItem({ label, value, unit, accent }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
        {label}
      </span>
      <span className={`font-mono text-sm font-semibold ${accent}`}>
        {value}
        {unit && <span className="ml-0.5 text-xs font-normal text-slate-500">{unit}</span>}
      </span>
    </div>
  )
}

export function StatsPanel() {
  const buildings = useCityStore((s) => s.buildings)
  const budget = useCityStore((s) => s.budget)

  const stats = useMemo(() => {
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
  }, [buildings, budget])

  return (
    <div className="flex items-center gap-6 rounded-xl border border-slate-700/60 bg-surface-800/80 px-4 py-2 backdrop-blur-md">
      <StatItem label="Budget" value={`$${stats.budget.toLocaleString()}`} accent="text-accent-emerald" />
      <div className="h-6 w-px bg-slate-700" />
      <StatItem label="Population" value={stats.population.toLocaleString()} accent="text-accent-cyan" />
      <div className="h-6 w-px bg-slate-700" />
      <StatItem
        label="Energy"
        value={stats.energy >= 0 ? `+${stats.energy}` : stats.energy}
        unit="MW"
        accent={stats.energy >= 0 ? 'text-accent-emerald' : 'text-amber-400'}
      />
      <div className="h-6 w-px bg-slate-700" />
      <StatItem label="Sustainability" value={stats.sustainability} accent="text-accent-violet" />
      <div className="h-6 w-px bg-slate-700" />
      <StatItem label="Buildings" value={stats.buildingCount} accent="text-slate-300" />
    </div>
  )
}
