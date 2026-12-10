const BlogLayout = ({ children }: LayoutProps<"/blog">) => {
	return (
		<div className="w-full flex">
			<div className="w-[200px] bg-black">hello</div>
			<div className="flex-1 bg-amber-300">{children}</div>
		</div>
	);
};
export default BlogLayout;
