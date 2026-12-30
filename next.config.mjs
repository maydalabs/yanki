export default {
  output: "export",
  basePath: "/yanki",
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  experimental: { cpus: 1 },
  webpack(config) {
    config.cache = false;
    return config;
  },
};
