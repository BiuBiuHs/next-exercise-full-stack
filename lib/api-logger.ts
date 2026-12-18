import { NextResponse, type NextRequest } from "next/server";
import { logError, logInfo } from "./logger";

type RouteHandler<C> = (
	request: NextRequest,
	context: C
) => Promise<Response> | Response;

export function withApiLogging<C = unknown>(handler: RouteHandler<C>): RouteHandler<C> {
	return async (request, context) => {
		const startedAt = Date.now();
		const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
		const { pathname, search } = new URL(request.url);
		const baseFields = {
			requestId,
			method: request.method,
			path: pathname + search,
		};

		try {
			const response = await handler(request, context);
			try {
				response.headers.set("x-request-id", requestId);
			} catch {
				// 某些 Response 的 headers 可能是只读的，此时只记录日志即可
			}
			logInfo("api.response", {
				...baseFields,
				status: response.status,
				durationMs: Date.now() - startedAt,
			});
			return response;
		} catch (error) {
			logError(
				"api.error",
				{ ...baseFields, status: 500, durationMs: Date.now() - startedAt },
				error
			);
			return NextResponse.json(
				{ error: "服务器内部错误" },
				{ status: 500, headers: { "x-request-id": requestId } }
			);
		}
	};
}
