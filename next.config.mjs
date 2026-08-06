/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Las imágenes en /public ya vienen optimizadas (JPG ~150 KB),
    // así se sirven directo sin depender del optimizador (sharp) en dev.
    unoptimized: true,
  },
};

export default nextConfig;
