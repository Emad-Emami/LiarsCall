# Avatar Package (`@liars-call/avatar`)

## Purpose

Self-contained face tracking and 3D avatar rendering pipeline. Takes webcam video input, extracts face landmarks via MediaPipe, and drives a GLTF/GLB or VRM avatar model in Three.js.

## Structure

```
packages/avatar/src/
├── index.ts                        ← barrel exports
├── types.ts                        ← TrackingResult, HeadRotation, BlendShapes, AvatarRendererOptions
├── mediapipe/
│   └── FaceTracker.ts              ← MediaPipe FaceLandmarker wrapper
├── renderer/
│   ├── AvatarRenderer.ts           ← GLTF/GLB renderer — morph targets via MORPH_MAP
│   └── VRMAvatarRenderer.ts        ← VRM renderer — expressions via VRMExpressionPresetName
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

### Two Renderers

| Renderer | Format | Bone detection | Expression system |
|---|---|---|---|
| `AvatarRenderer` | GLTF / GLB | `THREE.Bone` named `*neck*` | Morph targets via `MORPH_MAP` |
| `VRMAvatarRenderer` | VRM | `VRMHumanBoneName.Neck` | `VRMExpressionPresetName` via `expressionManager` |

- Use `VRMAvatarRenderer` for `.vrm` files — preferred format for game avatars (VRoid, Booth, etc.).
- Use `AvatarRenderer` for `.glb`/`.gltf` files with custom rigging.
- Both share the same `AvatarRendererOptions` type and the same `loadModel` / `applyTracking` / `render` / `dispose` API.
- Camera is auto-framed after `loadModel()` based on the model's bounding box — no hardcoded positions.
- Both renderers apply the same dampening factors: yaw × 0.6, pitch × 0.5, roll × 0.4.
- `VRMAvatarRenderer.render()` calls `vrm.update(delta)` every frame — required for spring bones and look-at.

### GLTF Model Requirements

- Must include a rigged skeleton with a `THREE.Bone` whose name contains `'neck'` (case-insensitive).
- Must include morph targets named: `jawOpen`, `mouthSmile_L`, `mouthSmile_R`, `eyeBlink_L`, `eyeBlink_R`, `browInnerUp`, `browOuterUp_L`, `browOuterUp_R`.

### VRM Model Requirements

- Standard VRM 1.0 humanoid skeleton (exported from VRoid Studio or compatible tools).
- Must define at least the standard expression presets: `aa`, `happy`, `blinkLeft`, `blinkRight`, `surprised`.
- Spring bone physics are handled automatically by `@pixiv/three-vrm`.

### Lifecycle

Every renderer instance must be properly disposed to prevent GPU memory leaks:

```ts
// Auto-detect VRM vs GLTF by extension
const isVrm = modelUrl.endsWith('.vrm')
const renderer = isVrm
  ? new VRMAvatarRenderer(options)
  : new AvatarRenderer(options)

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

## Morph Target Mapping (GLTF)

The `MORPH_MAP` in `AvatarRenderer.ts` connects GLTF blend shape names to tracking coefficients:

| GLTF Morph Target | Tracking Coefficient |
| ------------------ | -------------------- |
| `jawOpen`          | `mouthOpen`          |
| `mouthSmile_L/R`   | `mouthSmile`         |
| `eyeBlink_L`       | `eyeBlinkLeft`       |
| `eyeBlink_R`       | `eyeBlinkRight`      |
| `browInnerUp`      | `browInnerUp`        |
| `browOuterUp_L`    | `browOuterUpLeft`    |
| `browOuterUp_R`    | `browOuterUpRight`   |

## Expression Mapping (VRM)

The `EXPRESSION_MAP` in `VRMAvatarRenderer.ts` connects VRM preset names to tracking coefficients:

| VRM Expression Preset | Tracking Coefficient |
| --------------------- | -------------------- |
| `aa`                  | `mouthOpen`          |
| `happy`               | `mouthSmile`         |
| `blinkLeft`           | `eyeBlinkLeft`       |
| `blinkRight`          | `eyeBlinkRight`      |
| `surprised`           | `browInnerUp`        |

## Integration with LiveKit

Avatar rendering runs alongside LiveKit video tracks. The avatar canvas is an overlay/replacement for the raw video feed:

- When face tracking is active: show the 3D avatar.
- When face tracking is unavailable: fall back to the raw LiveKit video track.
- Never send the rendered avatar canvas as a video track — it's rendered locally on each client.
