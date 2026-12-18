import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-helpers";
import { parsePostFields } from "@/lib/post-validation";
import { withApiLogging } from "@/lib/api-logger";

type Context = { params: Promise<{ slug: string }> };

export const GET = withApiLogging<Context>(async (_req, { params }) => {
	const { slug } = await params;
	const post = await prisma.post.findUnique({ where: { slug } });
	if (!post) {
		return NextResponse.json({ error: "文章不存在" }, { status: 404 });
	}
	return NextResponse.json({ post });
});

export const PUT = withApiLogging<Context>(async (req, { params }) => {
	const { error: authError } = await requireAdmin();
	if (authError) return authError;

	const { slug } = await params;
	const body = await req.json().catch(() => null);
	const fields = parsePostFields(body);
	if ("error" in fields) {
		return NextResponse.json({ error: fields.error }, { status: 400 });
	}

	try {
		const exists = await prisma.post.findUnique({ where: { slug } });
		if (!exists) {
			return NextResponse.json({ error: "文章不存在" }, { status: 404 });
		}

		const post = await prisma.post.update({
			where: { slug },
			data: fields,
		});
		return NextResponse.json({ post });
	} catch (error) {
		console.error("Failed to update post", error);
		return NextResponse.json({ error: "更新文章失败" }, { status: 500 });
	}
});

export const DELETE = withApiLogging<Context>(async (_req, { params }) => {
	const { error: authError } = await requireAdmin();
	if (authError) return authError;

	const { slug } = await params;
	try {
		const exists = await prisma.post.findUnique({ where: { slug } });
		if (!exists) {
			return NextResponse.json({ error: "文章不存在" }, { status: 404 });
		}
		await prisma.post.delete({ where: { slug } });
		return NextResponse.json({ ok: true });
	} catch (error) {
		console.error("Failed to delete post", error);
		return NextResponse.json({ error: "删除文章失败" }, { status: 500 });
	}
});
