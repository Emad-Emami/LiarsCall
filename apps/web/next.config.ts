import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@liars-call/ui', '@liars-call/shared', '@liars-call/avatar'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.liarscall.com',
        pathname: '/avatar-models/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['pixi.js', 'three', '@livekit/components-react'],
  },
}

export default nextConfig
