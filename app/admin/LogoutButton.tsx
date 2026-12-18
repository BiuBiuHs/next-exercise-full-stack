"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
	return (
		<button
			type="button"
			onClick={() => signOut({ callbackUrl: "/" })}
			className="hover:text-black"
		>
			退出登录
		</button>
	);
}
