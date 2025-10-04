import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('3001'),
  DATABASE_URL: z.string().default('file:./dev.db'),
  SOLANA_RPC_URL: z.string().url().optional()
});

export const env = envSchema.parse(process.env);
