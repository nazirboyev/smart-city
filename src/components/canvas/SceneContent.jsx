import { Suspense } from 'react'
import { Lighting } from './Lighting'
import { SkyEnvironment } from './SkyEnvironment'
import { GroundGrid } from './GroundGrid'
import { CameraControls } from './CameraControls'
import { GroundPlane } from '../buildings/GroundPlane'
import { BuildingsLayer } from '../buildings/BuildingsLayer'
import { PlacementPreview } from '../buildings/PlacementPreview'

function SceneContentInner() {
  return (
    <>
      <SkyEnvironment />
      <Lighting />
      <GroundPlane />
      <GroundGrid />
      <BuildingsLayer />
      <PlacementPreview />
      <CameraControls />
    </>
  )
}

export function SceneContent() {
  return (
    <Suspense fallback={null}>
      <SceneContentInner />
    </Suspense>
  )
}
