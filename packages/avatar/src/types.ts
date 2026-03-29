export type HeadRotation = {
  yaw: number   // left/right
  pitch: number // up/down
  roll: number  // tilt
}

export type BlendShapes = {
  mouthOpen: number       // 0–1
  mouthSmile: number      // 0–1
  eyeBlinkLeft: number    // 0–1
  eyeBlinkRight: number   // 0–1
  browInnerUp: number     // 0–1
  browOuterUpLeft: number // 0–1
  browOuterUpRight: number // 0–1
}

export type TrackingResult = {
  detected: boolean
  headRotation: HeadRotation
  blendShapes: BlendShapes
  landmarks: Float32Array | null // 468 × 3
  timestamp: number
}

export type AvatarRendererOptions = {
  canvas: HTMLCanvasElement | OffscreenCanvas
  modelUrl: string
  width: number
  height: number
}
