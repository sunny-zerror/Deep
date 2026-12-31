/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    // The sources are WebP already. AVIF would be a little smaller, but takes far longer to make the
    // first time a photo is asked for, which is when visitors wait for it.
    formats: ["image/webp"],
    // Up to the largest photo in public/images, so few sizes have to be made
    deviceSizes: [640, 828, 1080, 1440],
    imageSizes: [128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 31, // a replaced photo needs a new file name
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
