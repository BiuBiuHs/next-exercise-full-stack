"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Post } from "@/lib/posts";

export default function AdminPage() {
	const [posts, setPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const load = useCallback(async () => {
		setLoading(true);
		setError("");
		try {
			const res = await fetch("/api/posts");
			if (!res.ok) throw new Error();
			const data = await res.json();
			setPosts(data.posts ?? []);
		} catch {
			setError("加载文章失败");
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		load();
	}, [load]);

	async function onDelete(slug: string, title: string) {
		if (!window.confirm(`确定删除《${title}》吗？`)) return;
		setError("");
		const res = await fetch(`/api/posts/${slug}`, { method: "DELETE" });
		if (!res.ok) {
			const data = await res.json().catch(() => ({}));
			setError(data.error ?? "删除失败");
			return;
		}
		setPosts((prev) => prev.filter((post) => post.slug !== slug));
	}

	return (
		<section>
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold text-black">文章管理</h1>
				<Link
					href="/admin/posts/new"
					className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
				>
					新建文章
				</Link>
			</div>

			{error && <p className="mt-4 text-sm text-red-600">{error}</p>}
			{loading ? (
				<p className="mt-6 text-zinc-500">加载中…</p>
			) : posts.length === 0 ? (
				<p className="mt-6 text-zinc-500">暂无文章</p>
			) : (
				<ul className="mt-6 space-y-3">
					{posts.map((post) => (
						<li
							key={post.slug}
							className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4"
						>
							<div className="min-w-0">
								<p className="truncate font-medium text-black">{post.title}</p>
								<p className="mt-1 text-sm text-zinc-500">
									{post.slug} · {post.publishedAt.slice(0, 10)} · {post.category}
								</p>
							</div>
							<div className="flex shrink-0 items-center gap-3 text-sm">
								<Link
									href={`/admin/posts/${post.slug}/edit`}
									className="text-blue-600 hover:underline"
								>
									编辑
								</Link>
								<button
									type="button"
									onClick={() => onDelete(post.slug, post.title)}
									className="text-red-600 hover:underline"
								>
									删除
								</button>
							</div>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}
