import "dotenv/config"; // ✅ 在这里加载 .env 文件
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"), // ✅ 连接 URL 在这里配置
  },
});