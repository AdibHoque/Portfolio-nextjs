/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Prefer AVIF/WebP — sharper per byte than the source PNGs.
    formats: ["image/avif", "image/webp"],
  },
  // The blog used to live at /journal. Old links, including ones in pins
  // already out on Pinterest, land on the same page under /blog.
  async redirects() {
    return [
      {source: "/journal", destination: "/blog", permanent: true},
      {source: "/journal/:path*", destination: "/blog/:path*", permanent: true},
    ];
  },
};

module.exports = nextConfig;
