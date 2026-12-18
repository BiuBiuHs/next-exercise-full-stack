import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, posts } from "@/lib/posts";

export default function BlogContent({ slug }: { slug?: string }) {
	if (slug) {
		const post = getPostBySlug(slug);
		if (!post) notFound();

		return (
			<article className="max-w-3xl">
				<p className="text-sm text-zinc-500">
					{post.date} · {post.category}
				</p>
				<h1 className="mt-2 text-3xl font-semibold tracking-tight text-black">
					{post.title}
				</h1>
				<div className="mt-6 space-y-4 leading-8 text-zinc-700">
					{post.content.split("\n\n").map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
				<Link
					href="/blog"
					className="mt-8 inline-block text-sm text-blue-600 hover:underline"
				>
					← 返回文章列表
				</Link>
			</article>
		);
	}

	return (
		<section className="max-w-3xl">
			<h1 className="text-3xl font-semibold tracking-tight text-black">
				文章列表
			</h1>
			<p className="mt-2 text-zinc-500">共 {posts.length} 篇文章（示例数据）</p>
			<ul className="mt-8 space-y-4">
				{posts.map((post) => (
					<li
						key={post.slug}
						className="rounded-xl border border-zinc-200 bg-white p-5"
					>
						<Link
							href={`/blog/${post.slug}`}
							className="text-lg font-medium text-black hover:text-blue-600"
						>
							{post.title}
						</Link>
						<p className="mt-1 text-sm text-zinc-500">
							{post.date} · {post.category}
						</p>
						<p className="mt-2 text-zinc-600">{post.excerpt}</p>
					</li>
				))}
			</ul>
		</section>
	);
}
