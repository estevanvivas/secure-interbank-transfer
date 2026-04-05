import dotenv from "dotenv";
import {z} from "zod";

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce
        .number()
        .int()
        .min(1)
        .max(65535)
        .default(3000),

    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    JWT_SECRET: z
        .string()
        .min(32),

    JWT_EXPIRATION_SECONDS: z.coerce
        .number()
        .int()
        .positive()
        .default(3600),

    OTP_TTL_SECONDS: z.coerce
        .number()
        .int()
        .positive()
        .default(300),

    INTERBANK_URL: z
        .url(),

    BANK_ROUTING_NUMBER: z
        .string()
        .min(1),

    INTERBANK_HASH_SECRET: z
        .string()
        .min(16),
});

export const env = Object.freeze(envSchema.parse(process.env));