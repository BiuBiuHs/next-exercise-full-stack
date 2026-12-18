// auth.ts
import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
	providers: [
		Credentials({
			credentials: {
				username: { label: "用户名", type: "text" },
				password: { label: "密码", type: "password" },
			},
			async authorize(credentials) {
				const username =
					typeof credentials?.username === "string"
						? credentials.username.trim()
						: "";
				const password =
					typeof credentials?.password === "string" ? credentials.password : "";

				if (!username || !password) return null;

				const user = await prisma.user.findUnique({ where: { username } });
				if (!user || !(await compare(password, user.passwordHash))) {
					return null;
				}

				return { id: user.id, name: user.username, role: user.role };
			},
		}),
	],
	session: { strategy: "jwt" },
	pages: {
		signIn: "/login",
	},
	callbacks: {
		jwt({ token, user }) {
			if (user) {
				token.id = user.id;
				token.role = user.role;
			}
			return token;
		},
		session({ session, token }) {
			if (session.user) {
				session.user.id = token.id as string;
				session.user.role = (token.role as string) ?? "USER";
			}
			return session;
		},
		authorized({ auth, request }) {
			const isLoggedIn = !!auth?.user;
			const { pathname } = request.nextUrl;
			if (isLoggedIn && (pathname === "/login" || pathname === "/register")) {
				const target = auth?.user?.role === "ADMIN" ? "/admin" : "/blog";
				return NextResponse.redirect(new URL(target, request.url));
			}
			if (pathname === "/admin" || pathname.startsWith("/admin/")) {
				if (!isLoggedIn) return false;
				if (auth?.user?.role !== "ADMIN") {
					return NextResponse.redirect(new URL("/blog", request.url));
				}
				return true;
			}
			const isPublicPage =
				pathname === "/" ||
				pathname === "/login" ||
				pathname === "/register" ||
				pathname === "/blog" ||
				pathname.startsWith("/blog/");
			if (isPublicPage) return true;
			return isLoggedIn;
		},
	},
});
