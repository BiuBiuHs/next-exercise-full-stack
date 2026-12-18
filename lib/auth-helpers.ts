import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function requireAdmin() {
	const session = await auth();
	if (!session?.user) {
		return {
			error: NextResponse.json({ error: "未登录" }, { status: 401 }),
		};
	}
	if (session.user.role !== "ADMIN") {
		return {
			error: NextResponse.json({ error: "无权限操作" }, { status: 403 }),
		};
	}
	return { session };
}
