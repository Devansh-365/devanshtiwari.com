/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      '/blog/*': ['./features/blog/data/posts/**/*'],
      '/blog/[slug]/md': ['./features/blog/data/posts/**/*'],
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "media.giphy.com",
      },
    ],
  },
  async rewrites() {
    // `/blog/<slug>.md` and `/work/<slug>.md` are the public addresses of a
    // post's or case study's Markdown; the handlers live at
    // app/(root)/blog/[slug]/md/route.ts and app/(root)/work/[slug]/md/route.ts.
    return [
      { source: '/blog/:slug.md', destination: '/blog/:slug/md' },
      { source: '/work/:slug.md', destination: '/work/:slug/md' },
    ]
  },
  async redirects() {
    return [
      {
        source: '/projects',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/projects/:id',
        destination: '/work',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
