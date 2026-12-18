import { Suspense } from "react";
import PostForm from "../../PostForm";

async function EditPost({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	return <PostForm slug={slug} />;
}

export default function EditPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	return (
		<Suspense fallback={<p className="text-zinc-500">加载中…</p>}>
			<EditPost params={params} />
		</Suspense>
	);
}
