export default () => ({
  app: {
    name: 'cosmetics-api',
    port: parseInt(process.env.PORT ?? '4000', 10),
  },
  database: {
    uri: process.env.MONGO_URI ?? process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/mypham',
  },
  auth: {
    accessTokenTtl: process.env.JWT_EXPIRES_IN ?? process.env.JWT_ACCESS_TTL ?? '7d',
    refreshTokenTtl: process.env.JWT_REFRESH_TTL ?? '30d',
    accessSecret: process.env.JWT_SECRET ?? process.env.JWT_ACCESS_SECRET ?? 'local-access-secret',
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? process.env.JWT_SECRET ?? 'local-refresh-secret',
  },
  maps: {
    provider: process.env.MAP_PROVIDER ?? 'mapbox',
    token: process.env.MAPBOX_TOKEN ?? '',
  },
  payments: {
    sandboxUrl:
      process.env.PAYMENT_SANDBOX_URL ??
      'https://sandbox-payments.example.com/api',
    momoKey: process.env.MOMO_PARTNER_KEY ?? '',
    zaloKey: process.env.ZALO_APP_KEY ?? '',
  },
  sentry: {
    dsn: process.env.SENTRY_DSN ?? '',
    environment: process.env.NODE_ENV ?? 'development',
  },
});
