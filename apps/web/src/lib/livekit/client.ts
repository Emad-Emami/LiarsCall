import { Room, VideoPresets, type RoomOptions } from 'livekit-client'

const defaultRoomOptions: RoomOptions = {
  adaptiveStream: true,
  dynacast: true,
  videoCaptureDefaults: {
    resolution: VideoPresets.h720.resolution,
  },
}

export function createRoom(options?: Partial<RoomOptions>): Room {
  return new Room({ ...defaultRoomOptions, ...options })
}

export async function connectToRoom(room: Room, url: string, token: string): Promise<void> {
  await room.connect(url, token, {
    autoSubscribe: true,
  })
}
