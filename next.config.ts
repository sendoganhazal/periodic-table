import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/search-ar-edu/periodic-table/**', // Google'ın 3D element resimleri için
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org', // Wikipedia görselleri için (en.wikipedia.org upload.wikimedia.org'u kullanır)
        port: '',
        pathname: '/wikipedia/commons/**',
      },
      {
        protocol: 'https',
        hostname: 'en.wikipedia.org', // Tedbir amaçlı sayfa domaini
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
