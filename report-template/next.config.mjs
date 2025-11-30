/** @type {import('next').NextConfig} */
const nextConfig = {
  // Output standalone for optimized production builds
  output: 'standalone',
  
  // Disable image optimization for sandbox (simpler setup)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

