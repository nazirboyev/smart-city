import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useUIStore } from '../../store/uiStore'

const PRESETS = {
  default: { position: [35, 32, 35], target: [0, 0, 0] },
  top: { position: [0, 55, 0.01], target: [0, 0, 0] },
  street: { position: [8, 6, 18], target: [0, 0, 0] },
}

export function CameraControls() {
  const cameraPreset = useUIStore((s) => s.cameraPreset)
  const controlsRef = useRef(null)
  const { camera } = useThree()

  useEffect(() => {
    const preset = PRESETS[cameraPreset] ?? PRESETS.default
    camera.position.set(...preset.position)
    if (controlsRef.current) {
      controlsRef.current.target.set(...preset.target)
      controlsRef.current.update()
    }
  }, [cameraPreset, camera])

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2.2}
      minDistance={8}
      maxDistance={90}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.6}
      panSpeed={0.8}
      zoomSpeed={0.9}
    />
  )
}

export { PRESETS }
