// db.ts
import dotenv from "dotenv";
dotenv.config();

import * as schema from "@shared/schema";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable must be set");
}

// Create PostgreSQL pool connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false
});

// Export Drizzle database instance
export const db = drizzle(pool, { schema });

console.log("✅ PostgreSQL database connected successfully!");
