import "dotenv/config";
import pg from "pg";
import { hash } from "bcryptjs";

const username = (process.argv[2] ?? process.env.ADMIN_USERNAME ?? "").trim();
const password = process.argv[3] ?? process.env.ADMIN_PASSWORD ?? "";

if (username.length < 3 || password.length < 8) {
	console.error(
		"用法: ADMIN_USERNAME=admin ADMIN_PASSWORD=你的密码(至少8位) pnpm admin:create\n" +
			"或: pnpm admin:create <用户名> <密码>"
	);
	process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
	const passwordHash = await hash(password, 12);
	await client.query(
		`INSERT INTO "User" ("id", "username", "passwordHash", "role", "updatedAt")
		 VALUES (gen_random_uuid()::text, $1, $2, 'ADMIN', NOW())
		 ON CONFLICT ("username") DO UPDATE SET
		   "passwordHash" = EXCLUDED."passwordHash",
		   "role" = 'ADMIN',
		   "updatedAt" = NOW()`,
		[username, passwordHash]
	);
	console.log(`管理员账号已就绪: ${username}`);
} finally {
	await client.end();
}
