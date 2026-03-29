# Avatar Package (`@liars-call/avatar`)

## Purpose

Self-contained face tracking and 3D avatar rendering pipeline. Takes webcam video input, extracts face landmarks via MediaPipe, and drives a GLTF avatar model in Three.js.

## Structure

```
packages/avatar/src/
├── index.ts                        ← barrel exports
├── types.ts                        ← TrackingResult, HeadRotation, BlendShapes, AvatarRendererOptions
├── mediapipe/
│   └── FaceTracker.ts              ← MediaPipe FaceLandmarker wrapper
├── renderer/
│   └── AvatarRenderer.ts           ← Three.js scene, model loading, morph target application
└── stream/
    └── VirtualCamera.ts            ← (future) virtual camera output for LiveKit
```

## Face Tracking Rules

### FaceTracker

- Wraps MediaPipe `FaceLandmarker` — initialized asynchronously via `init()`.
- Runs in `'VIDEO'` mode with GPU delegate for performance.
- Extracts 468 face landmarks (x, y, z) as a `Float32Array`.
- Extracts 7 blend shape coefficients mapped to avatar morph targets.
- Extracts head rotation (yaw, pitch, roll) from the facial transformation matrix.
- Always returns a `TrackingResult` — when no face is detected, `detected: false` with zeroed values.

### Performance Rules

- **Never** run face tracking on the main thread in a blocking way — use `requestAnimationFrame` for per-frame tracking.
- Guard against duplicate timestamps — skip frames where `timestamp <= lastTimestamp`.
- Limit pixel ratio to `Math.min(window.devicePixelRatio, 2)` to avoid GPU overload.
- Dispose the `FaceLandmarker` when the component unmounts — call `dispose()`.

## Avatar Rendering Rules

### AvatarRenderer

- Creates a Three.js `WebGLRenderer` with `alpha: true` and `antialias: true` for compositing over the game UI.
- Uses `GLTFLoader` to load avatar models from Cloudflare R2 CDN.
- Applies tracking data by mapping GLTF blend shape names → `BlendShapes` coefficients via `MORPH_MAP`.
- Head rotation is applied to the neck bone with dampening factors (yaw × 0.6, pitch × 0.5, roll × 0.4).

### Model Requirements

- Avatar models must be in GLTF/GLB format.
- Models must include a rigged skeleton with a bone whose name contains `'neck'` (case-insensitive).
- Models must include morph targets with standard naming: `jawOpen`, `mouthSmile_L`, `eyeBlink_L`, `browInnerUp`, etc.
- Camera is positioned for chest-and-above framing: `position(0, 1.4, 2.2)` looking at `(0, 1.4, 0)`.

### Lifecycle

Every renderer instance must be properly disposed to prevent GPU memory leaks:

```ts
const renderer = new AvatarRenderer(options)
await renderer.loadModel(modelUrl)

// Render loop
function animate() {
  const tracking = faceTracker.track(video, performance.now())
  renderer.applyTracking(tracking)
  renderer.render()
  requestAnimationFrame(animate)
}

// Cleanup
renderer.dispose()
faceTracker.dispose()
```

## Morph Target Mapping

The `MORPH_MAP` connects GLTF blend shape names to tracking coefficients:

| GLTF Morph Target | Tracking Coefficient |
| ------------------ | -------------------- |
| `jawOpen`          | `mouthOpen`          |
| `mouthSmile_L/R`   | `mouthSmile`         |
| `eyeBlink_L`       | `eyeBlinkLeft`       |
| `eyeBlink_R`       | `eyeBlinkRight`      |
| `browInnerUp`      | `browInnerUp`        |
| `browOuterUp_L`    | `browOuterUpLeft`    |
| `browOuterUp_R`    | `browOuterUpRight`   |

When adding new blend shapes, update both the `MORPH_MAP` in `AvatarRenderer.ts` and the `BlendShapeCoefficients` type in `@liars-call/shared`.

## Integration with LiveKit

Avatar rendering runs alongside LiveKit video tracks. The avatar canvas is an overlay/replacement for the raw video feed:

- When face tracking is active: show the 3D avatar.
- When face tracking is unavailable: fall back to the raw LiveKit video track.
- Never send the rendered avatar canvas as a video track — it's rendered locally on each client.
