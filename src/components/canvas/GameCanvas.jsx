import { Canvas } from '@react-three/fiber'
import { SceneContent } from './SceneContent'

export function GameCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      className="h-full w-full"
    >
      <SceneContent />
    </Canvas>
  )
}
