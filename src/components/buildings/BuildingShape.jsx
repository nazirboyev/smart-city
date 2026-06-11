import { memo } from 'react'

function BuildingShapeInner({ type, dims, def, isSelected, ghost = false }) {
  const { meshW: w, meshD: d, height: h } = dims
  const glow = isSelected ? 0.45 : 0.2
  const ghostProps = ghost ? { transparent: true, opacity: 0.5 } : {}

  const std = (color, emissive, intensity = glow, extra = {}) => (
    <meshStandardMaterial
      color={color}
      emissive={emissive}
      emissiveIntensity={intensity}
      {...ghostProps}
      {...extra}
    />
  )

  switch (type) {
    case 'house':
      return (
        <>
          <mesh castShadow={!ghost} receiveShadow position={[0, h * 0.4, 0]}>
            <boxGeometry args={[w, h * 0.8, d]} />
            {std(def.color, def.emissive, glow, { metalness: 0.2, roughness: 0.65 })}
          </mesh>
          <mesh castShadow={!ghost} position={[0, h * 0.88, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[w * 0.55, h * 0.35, 4]} />
            {std(def.accent, def.emissive, 0.15, { roughness: 0.8 })}
          </mesh>
        </>
      )

    case 'office':
      return (
        <>
          <mesh castShadow={!ghost} receiveShadow position={[0, h / 2, 0]}>
            <boxGeometry args={[w * 0.85, h, d * 0.85]} />
            {std(def.color, def.emissive, glow, { metalness: 0.5, roughness: 0.4 })}
          </mesh>
          <mesh position={[0, h + 0.15, 0]}>
            <boxGeometry args={[0.08, 0.3, 0.08]} />
            {std(def.accent, def.emissive, 0.5)}
          </mesh>
        </>
      )

    case 'school':
      return (
        <>
          <mesh castShadow={!ghost} receiveShadow position={[0, h / 2, 0]}>
            <boxGeometry args={[w, h, d]} />
            {std(def.color, def.emissive, glow, { metalness: 0.25, roughness: 0.6 })}
          </mesh>
          <mesh position={[w * 0.35, h + 0.2, 0]}>
            <boxGeometry args={[0.06, 0.4, 0.06]} />
            {std('#fef3c7', '#fef3c7', 0)}
          </mesh>
          <mesh position={[w * 0.35, h + 0.45, 0]}>
            <planeGeometry args={[0.25, 0.15]} />
            {std('#ef4444', '#ef4444', 0.3, { side: 2 })}
          </mesh>
        </>
      )

    case 'hospital':
      return (
        <>
          <mesh castShadow={!ghost} receiveShadow position={[0, h / 2, 0]}>
            <boxGeometry args={[w, h, d]} />
            {std('#f8fafc', def.emissive, glow * 0.5, { metalness: 0.3, roughness: 0.5 })}
          </mesh>
          <mesh position={[0, h * 0.55, d / 2 + 0.02]}>
            <boxGeometry args={[w * 0.15, h * 0.35, 0.04]} />
            {std(def.color, def.emissive, 0.4)}
          </mesh>
          <mesh position={[0, h * 0.55, d / 2 + 0.04]}>
            <boxGeometry args={[w * 0.35, h * 0.08, 0.04]} />
            {std(def.color, def.emissive, 0.4)}
          </mesh>
        </>
      )

    case 'park':
      return (
        <>
          <mesh receiveShadow position={[0, h / 2, 0]}>
            <boxGeometry args={[w, h, d]} />
            {std(def.color, def.emissive, 0.1, { roughness: 0.9 })}
          </mesh>
          {[[-0.25, -0.25], [0.2, 0.15], [-0.1, 0.3]].map(([tx, tz], i) => (
            <group key={i} position={[tx * w, h + 0.3, tz * d]}>
              <mesh castShadow={!ghost}>
                <cylinderGeometry args={[0.08, 0.1, 0.5, 6]} />
                {std('#92400e', '#92400e', 0, { roughness: 0.9 })}
              </mesh>
              <mesh castShadow={!ghost} position={[0, 0.45, 0]}>
                <coneGeometry args={[0.35, 0.7, 8]} />
                {std('#15803d', '#166534', 0.15)}
              </mesh>
            </group>
          ))}
        </>
      )

    case 'road':
      return (
        <>
          <mesh receiveShadow position={[0, h / 2, 0]}>
            <boxGeometry args={[w, h, d]} />
            {std(def.color, def.color, 0, { roughness: 0.95, metalness: 0.05 })}
          </mesh>
          <mesh position={[0, h + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[w * 0.12, d * 0.7]} />
            <meshBasicMaterial color="#cbd5e1" transparent={ghost} opacity={ghost ? 0.5 : 1} />
          </mesh>
        </>
      )

    case 'powerPlant':
      return (
        <>
          <mesh castShadow={!ghost} receiveShadow position={[0, h * 0.45, 0]}>
            <boxGeometry args={[w * 0.9, h * 0.9, d * 0.9]} />
            {std(def.color, def.emissive, glow, { metalness: 0.45, roughness: 0.45 })}
          </mesh>
          {[[-0.3, -0.25], [0.3, 0.25]].map(([tx, tz], i) => (
            <mesh key={i} castShadow={!ghost} position={[tx * w, h * 0.75, tz * d]}>
              <cylinderGeometry args={[0.18, 0.22, h * 0.6, 8]} />
              {std('#94a3b8', '#64748b', 0.2, { metalness: 0.6, roughness: 0.35 })}
            </mesh>
          ))}
          <mesh position={[0, h + 0.05, 0]}>
            <boxGeometry args={[w * 0.5, 0.08, d * 0.5]} />
            {std(def.accent, def.emissive, 0.5, { opacity: ghost ? 0.5 : 0.85 })}
          </mesh>
        </>
      )

    default:
      return (
        <mesh castShadow={!ghost} receiveShadow position={[0, h / 2, 0]}>
          <boxGeometry args={[w, h, d]} />
          {std(def.color, def.emissive, glow, { metalness: 0.35, roughness: 0.55 })}
        </mesh>
      )
  }
}

export const BuildingShape = memo(BuildingShapeInner)
