export type AvatarCategory = 'celebrity' | 'animal' | 'politician'

export interface AvatarCatalogItem {
  id: string
  name: string
  category: AvatarCategory
  modelUrl: string // GLTF/GLB URL from Cloudflare R2
  thumbnailUrl: string
  isPremium: boolean
  price: number | null // null = free
  isLimitedEdition: boolean
}

export interface OwnedAvatar {
  avatarId: string
  unlockedAt: string
  purchasedAt: string | null
}

export interface FaceLandmarks {
  landmarks: Float32Array // 468 × 3 (x, y, z) from MediaPipe
  headRotation: {
    yaw: number
    pitch: number
    roll: number
  }
  blendShapes: BlendShapeCoefficients
}

export interface BlendShapeCoefficients {
  mouthOpen: number
  mouthSmile: number
  eyeBlinkLeft: number
  eyeBlinkRight: number
  browInnerUp: number
  browOuterUpLeft: number
  browOuterUpRight: number
}
