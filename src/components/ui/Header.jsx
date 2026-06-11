import { useCityStore } from '../../store/cityStore'
import { useUIStore } from '../../store/uiStore'
import { saveToStorage, loadFromStorage, clearStorage } from '../../utils/storage'

const CAMERA_PRESETS = [
  { id: 'default', label: 'Overview' },
  { id: 'top', label: 'Top Down' },
  { id: 'street', label: 'Street Level' },
]

export function Header() {
  const undo = useCityStore((s) => s.undo)
  const redo = useCityStore((s) => s.redo)
  const resetCity = useCityStore((s) => s.resetCity)
  const exportCity = useCityStore((s) => s.exportCity)
  const loadCity = useCityStore((s) => s.loadCity)
  const history = useCityStore((s) => s.history)
  const future = useCityStore((s) => s.future)
  const setCameraPreset = useUIStore((s) => s.setCameraPreset)
  const cameraPreset = useUIStore((s) => s.cameraPreset)

  const handleSave = () => {
    saveToStorage(exportCity())
  }

  const handleLoad = () => {
    const data = loadFromStorage()
    if (data) loadCity(data)
  }

  const handleReset = () => {
    if (window.confirm('Reset the city? This cannot be undone.')) {
      resetCity()
      clearStorage()
    }
  }

  return (
    <header className="flex items-center justify-between gap-4 px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 ring-1 ring-accent-cyan/30">
          <span className="text-lg">🏙️</span>
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-slate-100">
            AI Smart City <span className="text-accent-cyan">2050</span>
          </h1>
          <p className="text-[11px] text-slate-500">Build the sustainable metropolis of tomorrow</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <select
          value={cameraPreset}
          onChange={(e) => setCameraPreset(e.target.value)}
          className="rounded-lg border border-slate-700/60 bg-surface-800/80 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md outline-none focus:border-accent-cyan/50"
        >
          {CAMERA_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          className="rounded-lg border border-slate-700/60 bg-surface-800/80 px-3 py-1.5 text-xs text-slate-400 backdrop-blur-md transition hover:text-slate-200 disabled:opacity-40"
          title="Undo (Ctrl+Z)"
        >
          ↩ Undo
        </button>
        <button
          type="button"
          onClick={redo}
          disabled={future.length === 0}
          className="rounded-lg border border-slate-700/60 bg-surface-800/80 px-3 py-1.5 text-xs text-slate-400 backdrop-blur-md transition hover:text-slate-200 disabled:opacity-40"
          title="Redo (Ctrl+Y)"
        >
          ↪ Redo
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg border border-slate-700/60 bg-surface-800/80 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:border-accent-cyan/40 hover:text-accent-cyan"
        >
          💾 Save
        </button>
        <button
          type="button"
          onClick={handleLoad}
          className="rounded-lg border border-slate-700/60 bg-surface-800/80 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:border-accent-cyan/40 hover:text-accent-cyan"
        >
          📂 Load
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-red-900/40 bg-red-950/30 px-3 py-1.5 text-xs text-red-400 backdrop-blur-md transition hover:border-red-700/50 hover:text-red-300"
        >
          Reset
        </button>
      </div>
    </header>
  )
}
