export type PostFields = {
	title: string;
	excerpt: string;
	content: string;
	category: string;
	publishedAt: Date;
};

export type PostInput = PostFields & { slug: string };

function text(value: unknown) {
	return typeof value === "string" ? value.trim() : "";
}

export function parsePostFields(body: unknown): PostFields | { error: string } {
	const data = (body ?? {}) as Record<string, unknown>;
	const title = text(data.title);
	const excerpt = text(data.excerpt);
	const content = text(data.content);
	const category = text(data.category);
	const publishedAtRaw = text(data.publishedAt);

	if (!title || !excerpt || !content || !category) {
		return { error: "标题、摘要、正文和分类不能为空" };
	}

	const publishedAt = new Date(publishedAtRaw || Date.now());
	if (Number.isNaN(publishedAt.getTime())) {
		return { error: "发布日期格式不正确" };
	}

	return { title, excerpt, content, category, publishedAt };
}

export function parseSlug(value: unknown): string | { error: string } {
	const slug = text(value);
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
		return { error: "slug 只能包含小写字母、数字和连字符" };
	}
	return slug;
}
