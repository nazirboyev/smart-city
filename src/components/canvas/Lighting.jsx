export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} color="#c7d2fe" />
      <hemisphereLight args={['#7dd3fc', '#0f172a', 0.45]} />
      <directionalLight
        castShadow
        position={[40, 60, 30]}
        intensity={1.2}
        color="#fef3c7"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-30, 20, -20]} intensity={0.25} color="#818cf8" />
    </>
  )
}
