import * as Joi from 'joi';

export const configValidationSchema = Joi.object({
  PORT: Joi.number().default(5000),
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  MONGODB_URI: Joi.string()
    .uri()
    .default('mongodb://127.0.0.1:27017/cosmetics-platform'),
  JWT_ACCESS_SECRET: Joi.string().default('local-access-secret'),
  JWT_REFRESH_SECRET: Joi.string().default('local-refresh-secret'),
  JWT_ACCESS_TTL: Joi.string().default('15m'),
  JWT_REFRESH_TTL: Joi.string().default('7d'),
  MAP_PROVIDER: Joi.string().valid('mapbox', 'google').default('mapbox'),
  MAPBOX_TOKEN: Joi.string().allow(''),
  PAYMENT_SANDBOX_URL: Joi.string()
    .uri()
    .default('https://sandbox-payments.example.com/api'),
  MOMO_PARTNER_KEY: Joi.string().allow(''),
  ZALO_APP_KEY: Joi.string().allow(''),
  SENTRY_DSN: Joi.string().allow(''),
});
