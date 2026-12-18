import { Suspense } from "react";
import BlogSidebar from "./components/BlogSidebar";
import { PostsProvider } from "./components/PostsProvider";

const BlogLayout = ({ children }: LayoutProps<"/blog">) => {
	return (
		<PostsProvider>
			<div className="flex min-h-screen w-full">
				<Suspense
					fallback={
						<aside className="w-48 shrink-0 bg-zinc-950 md:w-64" />
					}
				>
					<BlogSidebar />
				</Suspense>
				<main className="flex-1 bg-zinc-50 p-4 md:p-8">{children}</main>
			</div>
		</PostsProvider>
	);
};
export default BlogLayout;
