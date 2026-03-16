/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
    ],
  },
  experimental: {
    instrumentationHook: true,
  },
};

// Only wrap with Sentry if DSN is provided
if (process.env.SENTRY_DSN) {
  const { withSentryConfig } = require('@sentry/nextjs');
  const sentryWebpackPluginOptions = {
    silent: true,
  };
  module.exports = withSentryConfig(nextConfig, sentryWebpackPluginOptions, {
    hideSourceMaps: true,
  });
} else {
  module.exports = nextConfig;
}



