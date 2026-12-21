const basePath = '/SercanWerkstatt'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_SITE_BASE: basePath },
  images: { unoptimized: true },
}

export default nextConfig
