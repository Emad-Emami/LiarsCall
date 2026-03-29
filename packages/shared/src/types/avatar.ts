import type { AVATAR_CATEGORIES } from '../constants/avatar'

export type AvatarCategory = (typeof AVATAR_CATEGORIES)[number]

export type AvatarCatalogItem = {
  id: string
  name: string
  category: AvatarCategory
  modelUrl: string // GLTF/GLB URL from Cloudflare R2
  thumbnailUrl: string
  isPremium: boolean
  price: number | null // null = free
  isLimitedEdition: boolean
}

export type OwnedAvatar = {
  avatarId: string
  unlockedAt: string
  purchasedAt: string | null
}

export type FaceLandmarks = {
  landmarks: Float32Array // 468 × 3 (x, y, z) from MediaPipe
  headRotation: {
    yaw: number
    pitch: number
    roll: number
  }
  blendShapes: BlendShapeCoefficients
}

export type BlendShapeCoefficients = {
  mouthOpen: number
  mouthSmile: number
  eyeBlinkLeft: number
  eyeBlinkRight: number
  browInnerUp: number
  browOuterUpLeft: number
  browOuterUpRight: number
}
