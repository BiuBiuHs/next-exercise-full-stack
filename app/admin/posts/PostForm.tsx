"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type FormState = {
	slug: string;
	title: string;
	excerpt: string;
	category: string;
	publishedAt: string;
	content: string;
};

const emptyForm: FormState = {
	slug: "",
	title: "",
	excerpt: "",
	category: "",
	publishedAt: new Date().toISOString().slice(0, 10),
	content: "",
};

export default function PostForm({ slug }: { slug?: string }) {
	const router = useRouter();
	const isEdit = Boolean(slug);
	const [form, setForm] = useState<FormState>(emptyForm);
	const [loading, setLoading] = useState(isEdit);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (!slug) return;
		let cancelled = false;

		async function load() {
			try {
				const res = await fetch(`/api/posts/${slug}`);
				if (res.status === 401) {
					router.push("/login");
					return;
				}
				if (!res.ok) throw new Error();
				const data = await res.json();
				if (!cancelled) {
					setForm({
						slug: data.post.slug,
						title: data.post.title,
						excerpt: data.post.excerpt,
						category: data.post.category,
						publishedAt: data.post.publishedAt.slice(0, 10),
						content: data.post.content,
					});
				}
			} catch {
				if (!cancelled) setError("加载文章失败");
			} finally {
				if (!cancelled) setLoading(false);
			}
		}

		load();
		return () => {
			cancelled = true;
		};
	}, [slug, router]);

	function update<K extends keyof FormState>(key: K, value: FormState[K]) {
		setForm((prev) => ({ ...prev, [key]: value }));
	}

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError("");
		setSaving(true);

		try {
			const res = await fetch(isEdit ? `/api/posts/${slug}` : "/api/posts", {
				method: isEdit ? "PUT" : "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});

			if (res.status === 401) {
				router.push("/login");
				return;
			}

			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				setError(data.error ?? (isEdit ? "保存失败" : "发布失败"));
				return;
			}

			router.push("/admin");
			router.refresh();
		} catch {
			setError("网络错误，请重试");
		} finally {
			setSaving(false);
		}
	}

	if (loading) {
		return <p className="text-zinc-500">加载中…</p>;
	}

	const inputClass = "mt-1 w-full rounded border px-3 py-2 text-sm";

	return (
		<form onSubmit={onSubmit} className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
			<h1 className="text-2xl font-semibold text-black">
				{isEdit ? "编辑文章" : "写文章"}
			</h1>

			<label className="block text-sm">
				标题
				<input
					required
					value={form.title}
					onChange={(e) => update("title", e.target.value)}
					className={inputClass}
				/>
			</label>

			<label className="block text-sm">
				Slug（URL 路径，只能是小写字母、数字和连字符）
				<input
					required
					pattern="[a-z0-9]+(-[a-z0-9]+)*"
					value={form.slug}
					onChange={(e) => update("slug", e.target.value)}
					disabled={isEdit}
					className={`${inputClass} disabled:bg-zinc-100`}
				/>
			</label>

			<div className="grid gap-4 sm:grid-cols-2">
				<label className="block text-sm">
					分类
					<input
						required
						value={form.category}
						onChange={(e) => update("category", e.target.value)}
						className={inputClass}
					/>
				</label>
				<label className="block text-sm">
					发布日期
					<input
						required
						type="date"
						value={form.publishedAt}
						onChange={(e) => update("publishedAt", e.target.value)}
						className={inputClass}
					/>
				</label>
			</div>

			<label className="block text-sm">
				摘要
				<textarea
					required
					rows={2}
					value={form.excerpt}
					onChange={(e) => update("excerpt", e.target.value)}
					className={inputClass}
				/>
			</label>

			<label className="block text-sm">
				正文（段落之间空一行）
				<textarea
					required
					rows={12}
					value={form.content}
					onChange={(e) => update("content", e.target.value)}
					className={inputClass}
				/>
			</label>

			{error && <p className="text-sm text-red-600">{error}</p>}

			<div className="flex gap-3">
				<button
					disabled={saving}
					className="rounded bg-blue-600 px-5 py-2 text-sm text-white disabled:opacity-50"
				>
					{saving ? "保存中…" : isEdit ? "保存修改" : "发布文章"}
				</button>
				<button
					type="button"
					onClick={() => router.push("/admin")}
					className="rounded border px-5 py-2 text-sm"
				>
					取消
				</button>
			</div>
		</form>
	);
}
