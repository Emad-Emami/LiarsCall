/**
 * Captures an offscreen canvas as a MediaStream track to be sent via LiveKit.
 * The avatar is rendered into the canvas; captureStream() creates the virtual
 * camera feed that replaces the player's raw webcam stream.
 *
 * Performance target: ≤15% additional CPU on mid-range laptop (≤30fps render).
 */
export class VirtualCamera {
  private stream: MediaStream | null = null
  private frameRate: number

  constructor(frameRate = 30) {
    this.frameRate = frameRate
  }

  captureCanvas(canvas: HTMLCanvasElement): MediaStream {
    // @ts-expect-error captureStream exists in browser but not in TS lib types
    const stream = canvas.captureStream(this.frameRate) as MediaStream
    this.stream = stream
    return stream
  }

  getVideoTrack(): MediaStreamTrack | null {
    return this.stream?.getVideoTracks()[0] ?? null
  }

  stop(): void {
    this.stream?.getTracks().forEach((t) => t.stop())
    this.stream = null
  }
}
