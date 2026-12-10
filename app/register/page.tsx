"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
	const router = useRouter();
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError("");

		const form = new FormData(e.currentTarget);
		const username = String(form.get("username") ?? "").trim();
		const password = String(form.get("password") ?? "");
		const confirm = String(form.get("confirm") ?? "");

		if (username.length < 3) {
			setError("用户名至少 3 个字符");
			return;
		}
		if (password.length < 6) {
			setError("密码至少 6 位");
			return;
		}
		if (password !== confirm) {
			setError("两次输入的密码不一致");
			return;
		}

		setLoading(true);
		try {
			const res = await fetch("/api/register", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ username, password }),
			});

			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				setError(data.error ?? "注册失败，请重试");
				return;
			}

			// 注册成功后去登录页
			router.push("/login");
			router.refresh();
		} catch {
			setError("网络错误，请重试");
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className=" w-full flex min-h-screen items-center justify-center bg-gray-50">
			<form
				onSubmit={onSubmit}
				className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8 shadow"
			>
				<h1 className="text-xl font-semibold">注册</h1>

				<label className="block text-sm">
					用户名
					<input
						name="username"
						required
						minLength={3}
						className="mt-1 w-full rounded border px-3 py-2"
						autoComplete="username"
					/>
				</label>

				<label className="block text-sm">
					密码
					<input
						name="password"
						type="password"
						required
						minLength={6}
						className="mt-1 w-full rounded border px-3 py-2"
						autoComplete="new-password"
					/>
				</label>

				<label className="block text-sm">
					确认密码
					<input
						name="confirm"
						type="password"
						required
						className="mt-1 w-full rounded border px-3 py-2"
						autoComplete="new-password"
					/>
				</label>

				{error && <p className="text-sm text-red-600">{error}</p>}

				<button
					disabled={loading}
					className="w-full rounded bg-blue-600 py-2 text-white disabled:opacity-50"
				>
					{loading ? "注册中…" : "注册"}
				</button>

				<p className="text-center text-sm text-gray-500">
					已有账号？
					<Link href="/login" className="text-blue-600">
						去登录
					</Link>
				</p>
			</form>
		</main>
	);
}
