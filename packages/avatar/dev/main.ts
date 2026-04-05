import { FaceTracker } from '../src/mediapipe/FaceTracker'
import { AvatarRenderer } from '../src/renderer/AvatarRenderer'
import { VRMAvatarRenderer } from '../src/renderer/VRMAvatarRenderer'

const status = document.getElementById('status')!
const stats = document.getElementById('stats')!

function setStatus(msg: string) {
  status.textContent = msg
}

async function main() {
  const video = document.getElementById('webcam') as HTMLVideoElement
  const canvas = document.getElementById('avatar') as HTMLCanvasElement

  // --- Webcam ---
  setStatus('Requesting camera…')
  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
  video.srcObject = stream
  await video.play()

  // --- FaceTracker ---
  setStatus('Loading MediaPipe FaceLandmarker…')
  const tracker = new FaceTracker()
  await tracker.init()

  // --- Renderer — auto-select VRM or GLTF based on URL extension ---
  const modelUrl = new URLSearchParams(location.search).get('model')
  const isVrm = modelUrl?.toLowerCase().endsWith('.vrm') ?? false
  const renderer = isVrm
    ? new VRMAvatarRenderer({ canvas, width: 480, height: 270 })
    : new AvatarRenderer({ canvas, width: 480, height: 270 })

  if (modelUrl) {
    setStatus(`Loading ${isVrm ? 'VRM' : 'GLTF'} model…`)
    await renderer.loadModel(modelUrl)
    setStatus('Ready — face tracking active')
  } else {
    setStatus('Ready — no model loaded (pass ?model=<url>.vrm or .glb)')
  }

  // --- Render loop ---
  let frames = 0
  let detected = false

  function animate() {
    const result = tracker.track(video, performance.now())
    detected = result.detected

    renderer.applyTracking(result)
    renderer.render()

    if (frames % 10 === 0) {
      stats.textContent = [
        `detected : ${detected}`,
        `yaw      : ${result.headRotation.yaw.toFixed(1)}°`,
        `pitch    : ${result.headRotation.pitch.toFixed(1)}°`,
        `roll     : ${result.headRotation.roll.toFixed(1)}°`,
        `jawOpen  : ${result.blendShapes.mouthOpen.toFixed(3)}`,
        `smile    : ${result.blendShapes.mouthSmile.toFixed(3)}`,
        `blinkL   : ${result.blendShapes.eyeBlinkLeft.toFixed(3)}`,
        `blinkR   : ${result.blendShapes.eyeBlinkRight.toFixed(3)}`,
      ].join('\n')
    }
    frames++
    requestAnimationFrame(animate)
  }
  animate()

  // --- Cleanup ---
  window.addEventListener('pagehide', () => {
    tracker.dispose()
    renderer.dispose()
    stream.getTracks().forEach((t) => t.stop())
  })
}

main().catch((err: unknown) => {
  setStatus(`Error: ${err instanceof Error ? err.message : String(err)}`)
})
