import "dotenv/config";
import pg from "pg";

const posts = [
	{
		slug: "hello-world",
		title: "Hello World：我的第一篇博客",
		excerpt: "记录搭建这个博客的初衷，以及接下来想写的内容方向。",
		content:
			"这是博客的第一篇文章。\n\n这里用来记录学习 Next.js 与全栈开发过程中的一些笔记。后面会陆续整理路由、鉴权、数据库设计等主题的实践心得。",
		publishedAt: "2026-12-01T00:00:00.000Z",
		category: "随笔",
	},
	{
		slug: "nextjs-app-router",
		title: "Next.js App Router 入门笔记",
		excerpt: "梳理 layouts、pages、loading 与 error 这些约定文件的作用。",
		content:
			"App Router 以目录结构定义路由。\n\nlayout 会在其下的页面之间保持状态，page 对应具体的访问路径。理解这两者的嵌套关系，是组织页面结构的基础。",
		publishedAt: "2026-12-05T00:00:00.000Z",
		category: "前端",
	},
	{
		slug: "auth-with-next-auth",
		title: "使用 NextAuth 实现登录鉴权",
		excerpt: "从 Credentials Provider 到 proxy 路由拦截，搭建一套简单的登录流程。",
		content:
			"本文介绍如何用 NextAuth 的 Credentials Provider 对接数据库中的用户。\n\n再配合根目录的 proxy 与 authorized 回调，统一处理未登录用户的跳转。",
		publishedAt: "2026-12-10T00:00:00.000Z",
		category: "全栈",
	},
	{
		slug: "prisma-quickstart",
		title: "Prisma 快速上手",
		excerpt: "定义 schema、执行迁移，并在代码中读写数据。",
		content:
			"先在 schema.prisma 中定义模型，再执行迁移同步到数据库。\n\n在 Next.js 中注意复用 PrismaClient 实例，避免开发环境热更新时连接数暴涨。",
		publishedAt: "2026-12-12T00:00:00.000Z",
		category: "数据库",
	},
];

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
	for (const post of posts) {
		await client.query(
			`INSERT INTO "Post" ("id", "slug", "title", "excerpt", "content", "category", "publishedAt", "updatedAt")
			 VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6, NOW())
			 ON CONFLICT ("slug") DO UPDATE SET
			   "title" = EXCLUDED."title",
			   "excerpt" = EXCLUDED."excerpt",
			   "content" = EXCLUDED."content",
			   "category" = EXCLUDED."category",
			   "publishedAt" = EXCLUDED."publishedAt",
			   "updatedAt" = NOW()`,
			[
				post.slug,
				post.title,
				post.excerpt,
				post.content,
				post.category,
				post.publishedAt,
			]
		);
	}
	console.log(`Seeded ${posts.length} posts`);
} finally {
	await client.end();
}
