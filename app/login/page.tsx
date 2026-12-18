"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginPage() {
	const router = useRouter();
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError("");
		setLoading(true);
		const form = new FormData(e.currentTarget);

		// const res = await fetch("/api/login", {
		// 	method: "POST",
		// 	headers: { "Content-Type": "application/json" },
		// 	body: JSON.stringify({
		// 		username: form.get("username"),
		// 		password: form.get("password"),
		// 	}),
		// });

		const result = await signIn("credentials", {
			username: form.get("username"),
			password: form.get("password"),
			redirect: false, // 由我们自己控制跳转
		});

		setLoading(false);
		// if (!res.ok) {
		// 	const data = await res.json().catch(() => ({}));
		// 	setError(data.error ?? "登录失败，请重试");
		// 	return;
		// }
		// router.push("/blog");
		// router.refresh();
		if (result?.error) {
			// Auth.js 对 Credentials 的失败默认只返回 "CredentialsSignin"，不暴露具体原因
			setError("用户名或密码错误");
			return;
		}

		const session = await fetch("/api/auth/session")
			.then((res) => res.json())
			.catch(() => null);
		if (session?.user?.role === "ADMIN") {
			router.push("/admin");
		} else {
			router.push("/blog");
		}
		router.refresh();
	}

	return (
		<main className="w-full flex min-h-screen items-center justify-center bg-gray-50">
			<form
				onSubmit={onSubmit}
				className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8 shadow"
			>
				<h1 className="text-xl font-semibold">登录</h1>

				<label className="block text-sm">
					用户名
					<input
						name="username"
						required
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
						className="mt-1 w-full rounded border px-3 py-2"
						autoComplete="current-password"
					/>
				</label>

				{error && <p className="text-sm text-red-600">{error}</p>}

				<button
					disabled={loading}
					className="w-full rounded bg-blue-600 py-2 text-white disabled:opacity-50"
				>
					{loading ? "登录中…" : "登录"}
				</button>

				<p className="text-center text-sm text-gray-500">
					还没有账号？
					<a href="/register" className="text-blue-600">
						去注册
					</a>
				</p>
			</form>
		</main>
	);
}
