import { useUIStore, TOOLS } from '../../store/uiStore'

const TOOL_BUTTONS = [
  { id: TOOLS.BUILD, label: 'Build', shortcut: '1', icon: '🏗️' },
  { id: TOOLS.SELECT, label: 'Select', shortcut: '2', icon: '👆' },
  { id: TOOLS.DEMOLISH, label: 'Demolish', shortcut: '3', icon: '🔨' },
]

export function Toolbar() {
  const activeTool = useUIStore((s) => s.activeTool)
  const setTool = useUIStore((s) => s.setTool)
  const rotatePlacement = useUIStore((s) => s.rotatePlacement)
  const toggleGrid = useUIStore((s) => s.toggleGrid)
  const showGrid = useUIStore((s) => s.showGrid)

  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-700/60 bg-surface-800/80 p-1.5 backdrop-blur-md">
      {TOOL_BUTTONS.map((tool) => (
        <button
          key={tool.id}
          type="button"
          onClick={() => setTool(tool.id)}
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
            activeTool === tool.id
              ? 'bg-accent-cyan/15 text-accent-cyan ring-1 ring-accent-cyan/40'
              : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
          }`}
          title={`${tool.label} (${tool.shortcut})`}
        >
          <span>{tool.icon}</span>
          <span className="hidden sm:inline">{tool.label}</span>
        </button>
      ))}

      <div className="mx-1 h-6 w-px bg-slate-700" />

      <button
        type="button"
        onClick={rotatePlacement}
        className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-700/50 hover:text-slate-200"
        title="Rotate (R)"
      >
        ↻ Rotate
      </button>

      <button
        type="button"
        onClick={toggleGrid}
        className={`rounded-lg px-3 py-2 text-sm transition ${
          showGrid
            ? 'bg-slate-700/60 text-slate-200'
            : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
        }`}
        title="Toggle Grid (G)"
      >
        ⊞ Grid
      </button>
    </div>
  )
}
