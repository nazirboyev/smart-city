export function ControlsHint() {
  return (
    <div className="rounded-xl border border-slate-700/40 bg-surface-800/60 px-4 py-2.5 backdrop-blur-md">
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        Controls
      </p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-slate-400">
        <span><kbd className="font-mono text-accent-cyan">LMB</kbd> Place / Select</span>
        <span><kbd className="font-mono text-accent-cyan">Drag</kbd> Orbit camera</span>
        <span><kbd className="font-mono text-accent-cyan">Scroll</kbd> Zoom</span>
        <span><kbd className="font-mono text-accent-cyan">R</kbd> Rotate</span>
        <span><kbd className="font-mono text-accent-cyan">1-3</kbd> Tools</span>
        <span><kbd className="font-mono text-accent-cyan">Del</kbd> Demolish selected</span>
        <span><kbd className="font-mono text-accent-cyan">G</kbd> Toggle grid</span>
        <span><kbd className="font-mono text-accent-cyan">Ctrl+Z</kbd> Undo</span>
      </div>
    </div>
  )
}
