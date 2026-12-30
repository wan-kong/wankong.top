import { PostMetaTags } from "@/components/blog/post-meta-tags";
import type { BlogPost } from "@/lib/blog";
import { UserAvatar } from "../user-avatar/UserAvatar";

export function BlogPostHeader({ post }: { post: BlogPost }) {
	return (
		<header className="blog-enter border-border border-b pt-4 pb-6">
			<h1 className="text-balance font-semibold font-ui text-3xl leading-[1.15] tracking-[-0.025em] sm:text-5xl">
				{post.title}
			</h1>
			{post.description ? (
				<p className="mt-4 max-w-[40ic] text-pretty font-sans text-base text-muted-foreground leading-7">
					{post.description}
				</p>
			) : null}
			<div className="mt-4 flex flex-wrap items-center gap-2 text-muted-foreground text-xs">
				<div className="inline-flex items-center gap-1 border border-border px-2 py-1 font-data">
					<UserAvatar className="size-4 p-0"></UserAvatar>
					<span>wankong</span>
				</div>
				<PostMetaTags
					date={post.date}
					duration={post.duration}
					lang={post.lang}
					tags={post.tags}
				/>
			</div>
		</header>
	);
}
