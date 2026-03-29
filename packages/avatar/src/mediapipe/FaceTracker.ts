import { FaceLandmarker, FilesetResolver, type FaceLandmarkerResult } from '@mediapipe/tasks-vision'
import type { TrackingResult, HeadRotation, BlendShapes } from '../types'

const WASM_CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'

export class FaceTracker {
  private landmarker: FaceLandmarker | null = null
  private lastTimestamp = -1

  async init(): Promise<void> {
    const filesetResolver = await FilesetResolver.forVisionTasks(WASM_CDN)
    this.landmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
      baseOptions: {
        modelAssetPath:
          'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
        delegate: 'GPU',
      },
      outputFaceBlendshapes: true,
      outputFacialTransformationMatrixes: true,
      runningMode: 'VIDEO',
      numFaces: 1,
    })
  }

  track(videoFrame: HTMLVideoElement | ImageData, timestamp: number): TrackingResult {
    if (!this.landmarker) {
      return this.emptyResult(timestamp)
    }

    if (timestamp <= this.lastTimestamp) {
      return this.emptyResult(timestamp)
    }
    this.lastTimestamp = timestamp

    const result =
      videoFrame instanceof HTMLVideoElement
        ? this.landmarker.detectForVideo(videoFrame, timestamp)
        : this.landmarker.detect(videoFrame)

    return this.parseResult(result, timestamp)
  }

  dispose(): void {
    this.landmarker?.close()
    this.landmarker = null
  }

  private parseResult(result: FaceLandmarkerResult, timestamp: number): TrackingResult {
    if (!result.faceLandmarks.length) {
      return this.emptyResult(timestamp)
    }

    const landmarks = result.faceLandmarks[0]
    if (!landmarks) return this.emptyResult(timestamp)

    const flat = new Float32Array(landmarks.length * 3)
    for (let i = 0; i < landmarks.length; i++) {
      const lm = landmarks[i]! // loop index is 0..landmarks.length-1, always within bounds
      flat[i * 3] = lm.x
      flat[i * 3 + 1] = lm.y
      flat[i * 3 + 2] = lm.z
    }

    const headRotation = this.extractHeadRotation(result)
    const blendShapes = this.extractBlendShapes(result)

    return {
      detected: true,
      headRotation,
      blendShapes,
      landmarks: flat,
      timestamp,
    }
  }

  private extractHeadRotation(result: FaceLandmarkerResult): HeadRotation {
    const matrix = result.facialTransformationMatrixes?.[0]
    if (!matrix) return { yaw: 0, pitch: 0, roll: 0 }

    // Extract Euler angles from 4x4 transformation matrix (16 elements, indices 0–15 always defined)
    const m = matrix.data
    const pitch = Math.asin(-m[9]!) // index 9 is always present in a 4×4 matrix
    const yaw = Math.atan2(m[8]!, m[10]!) // indices 8, 10 always present
    const roll = Math.atan2(m[1]!, m[5]!) // indices 1, 5 always present

    return {
      yaw: yaw * (180 / Math.PI),
      pitch: pitch * (180 / Math.PI),
      roll: roll * (180 / Math.PI),
    }
  }

  private extractBlendShapes(result: FaceLandmarkerResult): BlendShapes {
    const categories = result.faceBlendshapes?.[0]?.categories ?? []
    const get = (name: string) =>
      categories.find((c) => c.categoryName === name)?.score ?? 0

    return {
      mouthOpen: get('jawOpen'),
      mouthSmile: Math.max(get('mouthSmileLeft'), get('mouthSmileRight')),
      eyeBlinkLeft: get('eyeBlinkLeft'),
      eyeBlinkRight: get('eyeBlinkRight'),
      browInnerUp: get('browInnerUp'),
      browOuterUpLeft: get('browOuterUpLeft'),
      browOuterUpRight: get('browOuterUpRight'),
    }
  }

  private emptyResult(timestamp: number): TrackingResult {
    return {
      detected: false,
      headRotation: { yaw: 0, pitch: 0, roll: 0 },
      blendShapes: {
        mouthOpen: 0,
        mouthSmile: 0,
        eyeBlinkLeft: 0,
        eyeBlinkRight: 0,
        browInnerUp: 0,
        browOuterUpLeft: 0,
        browOuterUpRight: 0,
      },
      landmarks: null,
      timestamp,
    }
  }
}
