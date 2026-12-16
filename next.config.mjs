/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: { '/**': ['./.v0-cms/**/*.md'] },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
