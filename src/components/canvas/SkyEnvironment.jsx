import { Stars } from '@react-three/drei'

export function SkyEnvironment() {
  return (
    <>
      <color attach="background" args={['#060a14']} />
      <fog attach="fog" args={['#060a14', 80, 160]} />
      <Stars radius={120} depth={60} count={3000} factor={3} saturation={0.2} fade speed={0.5} />
    </>
  )
}
