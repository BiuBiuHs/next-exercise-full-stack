// auth.ts
import NextAuth from "next-auth";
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

				return { id: user.id, name: user.username };
			},
		}),
	],
	session: { strategy: "jwt" },
	callbacks: {
		authorized({ auth, request }) {
			const isLoggedIn = !!auth?.user
			const isPublicPage = request.nextUrl.pathname === "/" || request.nextUrl.pathname === "/blog" || request.nextUrl.pathname.startsWith("/login")
			if (isPublicPage) return true
			return isLoggedIn
		},
	}
});
