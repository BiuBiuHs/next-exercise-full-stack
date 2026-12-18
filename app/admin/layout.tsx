import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
	return (
		<div className="flex min-h-screen w-full flex-col bg-zinc-50">
			<header className="border-b border-zinc-200 bg-white">
				<nav className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-6">
					<Link href="/admin" className="font-semibold text-black">
						管理后台
					</Link>
					<div className="flex items-center gap-5 text-sm text-zinc-600">
						<Link href="/admin" className="hover:text-black">
							文章管理
						</Link>
						<Link
							href="/admin/posts/new"
							className="rounded-full bg-black px-3 py-1.5 text-white hover:bg-zinc-700"
						>
							写文章
						</Link>
						<Link href="/blog" className="hover:text-black">
							查看博客
						</Link>
						<Link href="/" className="hover:text-black">
							首页
						</Link>
						<LogoutButton />
					</div>
				</nav>
			</header>
			<main className="mx-auto w-full max-w-4xl flex-1 p-6">{children}</main>
		</div>
	);
}
