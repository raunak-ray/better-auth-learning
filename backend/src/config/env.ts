import z from "zod";
import "dotenv/config";

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  BASE_URL: z.url().default("http://localhost"),
  WEB_URL: z.url().nonempty(),
  BETTER_AUTH_SECRET: z.string().nonempty(),
  BETTER_AUTH_URL: z.url().nonempty(),
  DB_URL: z.url().nonempty(),
  GITHUB_CLIENT_ID: z.coerce.string().nonempty(),
  GITHUB_CLIENT_SECRET: z.coerce.string().nonempty(),
});

function loadEnv() {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    throw new Error(z.prettifyError(result.error));
  }

  return result.data;
}

export const env = loadEnv();
