import BlogContent from "../components/BlogContent";
import { posts } from "@/lib/posts";

export function generateStaticParams() {
	return posts.map((post) => ({ slug: post.slug }));
}

export default async function Page({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	return <BlogContent slug={slug} />;
}
