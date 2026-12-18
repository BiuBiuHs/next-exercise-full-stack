import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-helpers";
import { parsePostFields, parseSlug } from "@/lib/post-validation";
import { withApiLogging } from "@/lib/api-logger";

export const GET = withApiLogging(async () => {
	try {
		const posts = await prisma.post.findMany({
			orderBy: { publishedAt: "desc" },
			select: {
				id: true,
				slug: true,
				title: true,
				excerpt: true,
				content: true,
				category: true,
				publishedAt: true,
			},
		});
		return NextResponse.json({ posts });
	} catch (error) {
		console.error("Failed to fetch posts", error);
		return NextResponse.json({ error: "获取文章失败" }, { status: 500 });
	}
});

export const POST = withApiLogging(async (req) => {
	const { error: authError } = await requireAdmin();
	if (authError) return authError;

	const body = await req.json().catch(() => null);
	const fields = parsePostFields(body);
	if ("error" in fields) {
		return NextResponse.json({ error: fields.error }, { status: 400 });
	}

	const slug = parseSlug((body as Record<string, unknown> | null)?.slug);
	if (typeof slug !== "string") {
		return NextResponse.json({ error: slug.error }, { status: 400 });
	}

	try {
		const exists = await prisma.post.findUnique({ where: { slug } });
		if (exists) {
			return NextResponse.json({ error: "该 slug 已存在" }, { status: 409 });
		}

		const post = await prisma.post.create({
			data: { slug, ...fields },
		});
		return NextResponse.json({ post }, { status: 201 });
	} catch (error) {
		console.error("Failed to create post", error);
		return NextResponse.json({ error: "创建文章失败" }, { status: 500 });
	}
});
