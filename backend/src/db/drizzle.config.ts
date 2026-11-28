import { defineConfig } from "drizzle-kit";
import { env } from "../config/env";

export default defineConfig({
  schema: "./src/db/schema/index.ts",
  out: "./src/db/migrations",
  dbCredentials: {
    url: env.DB_URL,
  },
  dialect: "postgresql",
  verbose: true,
  strict: true,
  casing: "snake_case",
});
