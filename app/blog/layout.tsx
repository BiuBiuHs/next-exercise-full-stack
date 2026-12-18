import BlogSidebar from "./components/BlogSidebar";

const BlogLayout = ({ children }: LayoutProps<"/blog">) => {
	return (
		<div className="flex min-h-screen w-full">
			<BlogSidebar />
			<main className="flex-1 bg-zinc-50 p-4 md:p-8">{children}</main>
		</div>
	);
};
export default BlogLayout;
