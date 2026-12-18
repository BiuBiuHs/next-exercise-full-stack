import { Suspense } from "react";
import BlogContent from "../components/BlogContent";

async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	return <BlogContent slug={slug} />;
}

export default function Page({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	return (
		<Suspense fallback={<p className="text-zinc-500">加载中…</p>}>
			<PostPage params={params} />
		</Suspense>
	);
}
