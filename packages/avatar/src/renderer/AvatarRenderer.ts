import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { AvatarRendererOptions, TrackingResult } from '../types'

// Morph target name mapping (GLTF blend shape names → tracking coefficients)
const MORPH_MAP: Record<string, keyof TrackingResult['blendShapes']> = {
  jawOpen: 'mouthOpen',
  mouthSmile_L: 'mouthSmile',
  mouthSmile_R: 'mouthSmile',
  eyeBlink_L: 'eyeBlinkLeft',
  eyeBlink_R: 'eyeBlinkRight',
  browInnerUp: 'browInnerUp',
  browOuterUp_L: 'browOuterUpLeft',
  browOuterUp_R: 'browOuterUpRight',
}

export class AvatarRenderer {
  private renderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private avatarRoot: THREE.Group | null = null
  private morphTargetMeshes: THREE.SkinnedMesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>[] = []
  private neckBone: THREE.Bone | null = null

  constructor(private options: AvatarRendererOptions) {
    this.renderer = new THREE.WebGLRenderer({
      canvas: options.canvas as HTMLCanvasElement,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setSize(options.width, options.height)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.scene = new THREE.Scene()

    // Chest-and-above framing: camera positioned to show from ~chest up
    this.camera = new THREE.PerspectiveCamera(45, options.width / options.height, 0.1, 100)
    this.camera.position.set(0, 1.4, 2.2)
    this.camera.lookAt(0, 1.4, 0)

    this.setupLighting()
  }

  async loadModel(modelUrl: string): Promise<void> {
    const loader = new GLTFLoader()
    const gltf = await loader.loadAsync(modelUrl)

    this.avatarRoot = gltf.scene
    this.scene.add(this.avatarRoot)

    // Collect morph target meshes
    this.morphTargetMeshes = []
    this.avatarRoot.traverse((obj) => {
      if (obj instanceof THREE.SkinnedMesh && obj.morphTargetInfluences) {
        this.morphTargetMeshes.push(
          obj as THREE.SkinnedMesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>,
        )
      }
      if (obj instanceof THREE.Bone && obj.name.toLowerCase().includes('neck')) {
        this.neckBone = obj
      }
    })
  }

  applyTracking(result: TrackingResult): void {
    if (!result.detected) return

    // Apply head rotation via neck bone
    if (this.neckBone) {
      const { yaw, pitch, roll } = result.headRotation
      this.neckBone.rotation.y = THREE.MathUtils.degToRad(yaw) * 0.6
      this.neckBone.rotation.x = THREE.MathUtils.degToRad(pitch) * 0.5
      this.neckBone.rotation.z = THREE.MathUtils.degToRad(roll) * 0.4
    }

    // Apply blend shapes
    for (const mesh of this.morphTargetMeshes) {
      const dict = mesh.morphTargetDictionary
      if (!dict) continue

      for (const [morphName, blendKey] of Object.entries(MORPH_MAP)) {
        const idx = dict[morphName]
        if (idx !== undefined && mesh.morphTargetInfluences) {
          mesh.morphTargetInfluences[idx] = result.blendShapes[blendKey]
        }
      }
    }
  }

  render(): void {
    this.renderer.render(this.scene, this.camera)
  }

  dispose(): void {
    this.renderer.dispose()
    this.scene.clear()
  }

  private setupLighting(): void {
    const ambient = new THREE.AmbientLight(0xffffff, 0.6)
    this.scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(1, 2, 2)
    this.scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0x8888ff, 0.4)
    fillLight.position.set(-2, 1, 1)
    this.scene.add(fillLight)
  }
}
