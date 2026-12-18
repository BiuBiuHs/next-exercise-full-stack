"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";

type SessionUser = {
	name?: string | null;
	role?: string;
};

const linkClass =
	"text-zinc-700 transition-colors hover:text-black dark:text-zinc-300 dark:hover:text-white";

export default function UserNav() {
	const [user, setUser] = useState<SessionUser | null>(null);
	const [loaded, setLoaded] = useState(false);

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
				if (!cancelled) setLoaded(true);
			});

		return () => {
			cancelled = true;
		};
	}, []);

	if (!loaded) {
		return (
			<span
				aria-hidden="true"
				className="inline-block h-5 w-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800"
			/>
		);
	}

	if (!user) {
		return (
			<>
				<Link href="/login" className={linkClass}>
					登录
				</Link>
				<Link
					href="/register"
					className="rounded-full bg-black px-4 py-1.5 text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-300"
				>
					注册
				</Link>
			</>
		);
	}

	return (
		<>
			<span className="text-zinc-700 dark:text-zinc-300">{user.name}</span>
			{user.role === "ADMIN" && (
				<Link href="/admin" className={linkClass}>
					管理后台
				</Link>
			)}
			<button
				type="button"
				onClick={() => signOut({ callbackUrl: "/login" })}
				className={linkClass}
			>
				退出登录
			</button>
		</>
	);
}
