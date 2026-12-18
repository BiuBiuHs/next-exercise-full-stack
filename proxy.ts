import type { NextFetchEvent, NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { logInfo } from "@/lib/logger";

// auth 未传自定义回调时，会走 auth.ts 里的 authorized 回调做鉴权与重定向
const authProxy = auth as unknown as (
	request: NextRequest,
	event: NextFetchEvent
) => Promise<Response>;

export default function proxy(request: NextRequest, event: NextFetchEvent) {
	const { pathname, search } = request.nextUrl;

	if (pathname === "/api" || pathname.startsWith("/api/")) {
		const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
		logInfo("api.request", {
			requestId,
			method: request.method,
			path: pathname + search,
			ip: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined,
			userAgent: request.headers.get("user-agent") ?? undefined,
		});

		const requestHeaders = new Headers(request.headers);
		requestHeaders.set("x-request-id", requestId);
		const response = NextResponse.next({ request: { headers: requestHeaders } });
		response.headers.set("x-request-id", requestId);
		return response;
	}

	return authProxy(request, event);
}

// matcher 里的排除规则是逐条列出的，不会自动识别“所有静态文件”，所以 .svg、.png 这类资源需要显式加进去，否则它们仍会走中间件逻辑，未登录时被重定向成 HTML，浏览器解析就报错。
export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
	],
};
