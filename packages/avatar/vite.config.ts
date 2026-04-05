import { defineConfig } from 'vite'

export default defineConfig({
  root: 'dev',
  server: {
    port: 5174,
    headers: {
      // Required for WebAssembly (MediaPipe) in cross-origin isolated context
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'credentialless',
    },
  },
})
