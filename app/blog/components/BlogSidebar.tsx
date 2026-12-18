"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { posts } from "@/lib/posts";

export default function BlogSidebar() {
	const pathname = usePathname();

	return (
		<aside className="w-48 shrink-0 border-r md:w-64 border-zinc-800 bg-zinc-950 p-4 text-zinc-300 md:p-6">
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
		</aside>
	);
}
