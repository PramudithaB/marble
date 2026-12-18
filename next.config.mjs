import assetMap from "./scripts/asset-map.json" with { type: "json" };

// 301 every original WordPress upload URL (including resized variants such as -1024x682)
// to its new home so existing image search results and backlinks keep working.
const uploadRedirects = Object.entries(assetMap).map(([flat, dest]) => {
  const [year, month, ...rest] = flat.split("_");
  const file = rest.join("_");
  const dot = file.lastIndexOf(".");
  const base = file.slice(0, dot).replace(/[()]/g, "\\$&");
  const ext = file.slice(dot + 1);
  return {
    source: `/wp-content/uploads/${year}/${month}/${base}:size(-\\d+x\\d+)?.${ext}`,
    destination: `/images/${dest}`,
    statusCode: 301,
  };
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Match the original WordPress URLs exactly (all ended in a trailing slash)
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Original pages with no content / no longer needed
      { source: "/blog/", destination: "/", statusCode: 301 },
      { source: "/my-account/", destination: "/contact-us/", statusCode: 301 },
      { source: "/locations.kml", destination: "/contact-us/", statusCode: 301 },
      // Common alternate paths
      { source: "/our-works/", destination: "/works/", statusCode: 301 },
      { source: "/projects/", destination: "/works/", statusCode: 301 },
      { source: "/about/", destination: "/about-us/", statusCode: 301 },
      { source: "/contact/", destination: "/contact-us/", statusCode: 301 },
      { source: "/technology/", destination: "/services/", statusCode: 301 },
      { source: "/our-technology/", destination: "/services/", statusCode: 301 },
      { source: "/before-after/", destination: "/gallery/", statusCode: 301 },
      // WordPress artefacts
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/local-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/home/", destination: "/", statusCode: 301 },
      { source: "/feed/", destination: "/", statusCode: 301 },
      { source: "/author/:slug*", destination: "/about-us/", statusCode: 301 },
      { source: "/wp-admin/:path*", destination: "/", permanent: false },
      { source: "/wp-login.php", destination: "/", permanent: false },
      ...uploadRedirects,
    ];
  },
};

export default nextConfig;
