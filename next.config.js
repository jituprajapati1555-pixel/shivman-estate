
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  basePath: "/shivman-estate",
  assetPrefix: "/shivman-estate/",

  trailingSlash: true,

  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
