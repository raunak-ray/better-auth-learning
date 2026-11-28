import { Pool } from "pg";
import { env } from "../config/env";
import { drizzle } from "drizzle-orm/node-postgres";

export const pool = new Pool({
  connectionString: env.DB_URL,
});

export const db = drizzle(pool);
