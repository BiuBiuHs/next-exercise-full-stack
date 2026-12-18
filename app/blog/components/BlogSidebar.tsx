"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { usePosts } from "./PostsProvider";

type SessionUser = {
	name?: string | null;
	role?: string;
};

export default function BlogSidebar() {
	const pathname = usePathname();
	const { posts, loading, error } = usePosts();
	const [user, setUser] = useState<SessionUser | null>(null);
	const [sessionLoaded, setSessionLoaded] = useState(false);

	useEffect(() => {
		let cancelled = false;
		fetch("/api/auth/session")
			.then((res) => (res.ok ? res.json() : null))
			.then((session) => {
				if (!cancelled) setUser(session?.user ?? null);
			})
			.catch(() => {
				if (!cancelled) setUser(null);
			})
			.finally(() => {
				if (!cancelled) setSessionLoaded(true);
			});
		return () => {
			cancelled = true;
		};
	}, [pathname]);

	return (
		<aside className="w-48 shrink-0 border-r border-zinc-800 bg-zinc-950 p-4 text-zinc-300 md:w-64 md:p-6">
			<Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
				← 返回首页
			</Link>
			<h2 className="mt-6 mb-4 text-lg font-semibold text-white">博客导航</h2>
			<nav className="flex flex-col gap-1">
				<Link
					href="/blog"
					className={`rounded px-3 py-2 text-sm transition-colors ${
						pathname === "/blog"
							? "bg-zinc-800 text-white"
							: "hover:bg-zinc-900 hover:text-white"
					}`}
				>
					全部文章
				</Link>
				{loading && <p className="px-3 py-2 text-sm text-zinc-500">加载中…</p>}
				{error && <p className="px-3 py-2 text-sm text-red-400">{error}</p>}
				{posts.map((post) => {
					const active = pathname === `/blog/${post.slug}`;
					return (
						<Link
							key={post.slug}
							href={`/blog/${post.slug}`}
							className={`rounded px-3 py-2 text-sm transition-colors ${
								active
									? "bg-zinc-800 text-white"
									: "hover:bg-zinc-900 hover:text-white"
							}`}
						>
							<span className="block truncate">{post.title}</span>
							<span className="text-xs text-zinc-500">{post.category}</span>
						</Link>
					);
				})}
			</nav>
			{sessionLoaded && user && (
				<div className="mt-6 space-y-2 border-t border-zinc-800 pt-4">
					<p className="px-3 text-sm text-zinc-400">{user.name}</p>
					{user.role === "ADMIN" && (
						<Link
							href="/admin"
							className="block rounded border border-zinc-700 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
						>
							管理后台
						</Link>
					)}
					<button
						type="button"
						onClick={() => signOut({ callbackUrl: "/login" })}
						className="block w-full rounded px-3 py-2 text-left text-sm text-zinc-400 hover:bg-zinc-900 hover:text-white"
					>
						退出登录
					</button>
				</div>
			)}
			{sessionLoaded && !user && (
				<Link
					href="/login"
					className="mt-6 block rounded border border-zinc-700 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
				>
					登录
				</Link>
			)}
		</aside>
	);
}
