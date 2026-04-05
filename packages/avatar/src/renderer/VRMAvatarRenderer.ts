import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { VRMLoaderPlugin, VRMHumanBoneName, VRMExpressionPresetName } from '@pixiv/three-vrm'
import type { VRM } from '@pixiv/three-vrm'
import type { AvatarRendererOptions, TrackingResult } from '../types'

// Maps our BlendShapes coefficients to VRM standard expression preset names
const EXPRESSION_MAP: Partial<Record<VRMExpressionPresetName, keyof TrackingResult['blendShapes']>> = {
  [VRMExpressionPresetName.Aa]: 'mouthOpen',
  [VRMExpressionPresetName.Happy]: 'mouthSmile',
  [VRMExpressionPresetName.BlinkLeft]: 'eyeBlinkLeft',
  [VRMExpressionPresetName.BlinkRight]: 'eyeBlinkRight',
  [VRMExpressionPresetName.Surprised]: 'browInnerUp',
}

export class VRMAvatarRenderer {
  private renderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private vrm: VRM | null = null
  private clock = new THREE.Clock()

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

    this.camera = new THREE.PerspectiveCamera(45, options.width / options.height, 0.1, 100)
    this.camera.position.set(0, 1.4, 2.2)
    this.camera.lookAt(0, 1.4, 0)

    this.setupLighting()
  }

  async loadModel(modelUrl: string): Promise<void> {
    const loader = new GLTFLoader()
    loader.register((parser) => new VRMLoaderPlugin(parser))

    const gltf = await loader.loadAsync(modelUrl)
    this.vrm = gltf.userData.vrm as VRM
    this.scene.add(this.vrm.scene)

    // Frame on head bone position — ignores T-pose arm wingspan entirely
    const headNode = this.vrm.humanoid.getNormalizedBoneNode(VRMHumanBoneName.Head)
    const neckNode = this.vrm.humanoid.getNormalizedBoneNode(VRMHumanBoneName.Neck)

    const box = new THREE.Box3().setFromObject(this.vrm.scene)
    const size = box.getSize(new THREE.Vector3())

    // Use head bone world position if available, otherwise fall back to top of bounding box
    const headPos = new THREE.Vector3()
    if (headNode) {
      headNode.getWorldPosition(headPos)
    } else {
      headPos.set(0, box.min.y + size.y * 0.92, 0)
    }

    // Look-at: midpoint between neck and head (upper chest framing)
    const neckPos = new THREE.Vector3()
    if (neckNode) {
      neckNode.getWorldPosition(neckPos)
    } else {
      neckPos.copy(headPos).setY(headPos.y - size.y * 0.08)
    }

    const target = new THREE.Vector3(
      headPos.x,
      (headPos.y + neckPos.y) / 2,
      headPos.z,
    )

    // Head height is roughly 1/8 of total body height — use that to set zoom
    const headHeight = size.y * 0.14
    const fovRad = this.camera.fov * (Math.PI / 180)
    const distance = (headHeight * 2.2) / 2 / Math.tan(fovRad / 2)

    this.camera.position.set(target.x, target.y, target.z + distance)
    this.camera.lookAt(target)
  }

  applyTracking(result: TrackingResult): void {
    if (!this.vrm || !result.detected) return

    const { humanoid, expressionManager } = this.vrm

    // Head rotation via normalized neck bone
    const neck = humanoid.getNormalizedBoneNode(VRMHumanBoneName.Neck)
    if (neck) {
      const { yaw, pitch, roll } = result.headRotation
      neck.rotation.y = THREE.MathUtils.degToRad(yaw) * 0.6
      neck.rotation.x = THREE.MathUtils.degToRad(pitch) * 0.5
      neck.rotation.z = THREE.MathUtils.degToRad(roll) * 0.4
    }

    // Facial expressions via VRM expression manager
    if (expressionManager) {
      for (const [preset, blendKey] of Object.entries(EXPRESSION_MAP) as [VRMExpressionPresetName, keyof TrackingResult['blendShapes']][]) {
        expressionManager.setValue(preset, result.blendShapes[blendKey])
      }
    }
  }

  render(): void {
    // VRM must be updated each frame for spring bones and look-at to work
    this.vrm?.update(this.clock.getDelta())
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
