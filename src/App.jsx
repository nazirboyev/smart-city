import { GameCanvas } from './components/canvas/GameCanvas'
import { Header } from './components/ui/Header'
import { Toolbar } from './components/ui/Toolbar'
import { StatsPanel } from './components/ui/StatsPanel'
import { BuildingPalette } from './components/ui/BuildingPalette'
import { ControlsHint } from './components/ui/ControlsHint'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

export default function App() {
  useKeyboardShortcuts()

  return (
    <div className="relative flex h-full w-full flex-col bg-surface-900">
      <div className="relative z-10 shrink-0">
        <Header />
      </div>

      <div className="relative min-h-0 flex-1">
        <GameCanvas />

        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4">
          <div className="pointer-events-auto flex justify-center">
            <StatsPanel />
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="pointer-events-auto flex flex-col gap-3">
              <BuildingPalette />
            </div>

            <div className="pointer-events-auto flex flex-col items-end gap-3">
              <Toolbar />
              <ControlsHint />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
