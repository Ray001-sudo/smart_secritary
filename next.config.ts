import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // 1. STYLING FIX: Forces Next.js to use this folder as the root.
  // This ensures Tailwind and PostCSS find your local configs instead of looking in C:\Users\dedll\
  outputFileTracingRoot: path.join(__dirname),

  experimental: {
    // 2. PERFORMANCE: Optimized for high-speed AI streaming and file processing
    serverActions: {
      bodySizeLimit: '5mb', // Increased to 5mb for high-res document scans
    },
  },

  images: {
    // 3. MEDIA: Allows images from Cloudinary and any secure AI storage providers
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: '**', // Broad support for various AI/Storage CDNs
      },
    ],
  },

  // 4. SECURITY: Prevents clickjacking and MIME-type sniffing (Crucial for a Secretary App)
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;