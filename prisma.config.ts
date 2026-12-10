import "dotenv/config"; // load .env file locally
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Do not throw when DATABASE_URL is absent (e.g. `prisma generate` during build).
    // Commands that connect to the database still need a real value at runtime.
    url: process.env.DATABASE_URL ?? "",
  },
});