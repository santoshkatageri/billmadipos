const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV === "development"
});

/**
 * IMPORTANT:
 * next-pwa still uses webpack.
 * We explicitly disable turbopack to avoid conflicts.
 */
module.exports = withPWA({
  reactStrictMode: true,
  experimental: {
    turbo: false
  }
});
