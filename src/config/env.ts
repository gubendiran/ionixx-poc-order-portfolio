import "dotenv/config";
import Joi from "joi";

const schema = Joi.object({
  NODE_ENV: Joi.string().valid("development", "test", "production").default("development"),
  PORT: Joi.number().port().default(3000),
  LOG_LEVEL: Joi.string().valid("fatal", "error", "warn", "info", "debug", "trace", "silent").default("info"),
  CORS_ORIGIN: Joi.string().default("*"),
  SHARE_QUANTITY_DECIMAL_PRECISION: Joi.number().integer().min(1).max(7).default(3),
  DEFAULT_SHARE_PRICE: Joi.number().positive().default(100),
  DEFAULT_ORDER_LIST_COUST: Joi.number().positive().default(10)
}).unknown(true);

const { value, error } = schema.validate(process.env, {
  abortEarly: false,
  convert: true
});

if (error) {
  throw new Error(`Invalid environment configuration: ${error.message}`);
}

export const env = {
  nodeEnv: value.NODE_ENV as "development" | "test" | "production",
  port: value.PORT as number,
  logLevel: value.LOG_LEVEL as string,
  corsOrigin: value.CORS_ORIGIN as string,
  defaultSharePrice: value.DEFAULT_SHARE_PRICE as number,
  shareQtyDecimalPrecision: value.SHARE_QUANTITY_DECIMAL_PRECISION as number,
  orderListSize: value.DEFAULT_ORDER_LIST_COUST as number
};
