import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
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
}
