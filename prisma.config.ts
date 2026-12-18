import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Supabase can use a separate direct/session connection for migrations.
    // Reading process.env allows client generation without a running database.
    url: process.env.DIRECT_URL || process.env.DATABASE_URL,
  },
});
