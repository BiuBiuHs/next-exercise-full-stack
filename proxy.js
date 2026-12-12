export { auth as proxy } from "@/auth";

//匹配不拦截的请求前缀
// matcher 里的排除规则是逐条列出的，不会自动识别“所有静态文件”，所以 .svg、.png 这类资源需要显式加进去，否则它们仍会走中间件逻辑，未登录时被重定向成 HTML，浏览器解析就报错。
export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|api/auth|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
	],
};
