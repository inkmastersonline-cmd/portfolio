/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for @react-three/fiber tree-shaking
  transpilePackages: ["three"],
};

export default nextConfig;
