"use client";

import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from "react";
import type { Post } from "@/lib/posts";

type PostsState = {
	posts: Post[];
	loading: boolean;
	error: string | null;
};

const PostsContext = createContext<PostsState>({
	posts: [],
	loading: true,
	error: null,
});

export function PostsProvider({ children }: { children: ReactNode }) {
	const [state, setState] = useState<PostsState>({
		posts: [],
		loading: true,
		error: null,
	});

	useEffect(() => {
		let cancelled = false;

		async function load() {
			try {
				const res = await fetch("/api/posts");
				if (!res.ok) throw new Error(`Request failed: ${res.status}`);
				const data = await res.json();
				if (!cancelled) {
					setState({ posts: data.posts ?? [], loading: false, error: null });
				}
			} catch {
				if (!cancelled) {
					setState({ posts: [], loading: false, error: "加载文章失败" });
				}
			}
		}

		load();
		return () => {
			cancelled = true;
		};
	}, []);

	return <PostsContext.Provider value={state}>{children}</PostsContext.Provider>;
}

export function usePosts() {
	return useContext(PostsContext);
}
