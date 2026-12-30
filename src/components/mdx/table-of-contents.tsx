"use client";

import { useEffect, useState } from "react";
import type { TableOfContentsItem } from "@/lib/mdx-toc";
import { cn } from "@/lib/utils";

type TableOfContentsProps = {
	items: TableOfContentsItem[];
};

export function TableOfContents({ items }: TableOfContentsProps) {
	const [activeId, setActiveId] = useState<string>();

	useEffect(() => {
		const headings = items
			.map((item) => document.getElementById(item.url.slice(1)))
			.filter((heading): heading is HTMLElement => heading !== null);

		if (headings.length === 0) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.find((entry) => entry.isIntersecting);

				if (visible) {
					setActiveId(visible.target.id);
				}
			},
			{
				rootMargin: "-96px 0px -65% 0px",
				threshold: 0.01,
			},
		);

		for (const heading of headings) {
			observer.observe(heading);
		}

		return () => observer.disconnect();
	}, [items]);

	if (items.length === 0) {
		return null;
	}

	return (
		<nav
			aria-label="Article contents"
			className="blog-enter border-border/60 border-l pl-3.5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
		>
			<div className="mb-2.5 font-data text-[10px] text-muted-foreground/70 uppercase tracking-[0.18em]">
				CONTENTS
			</div>
			<ol className="grid gap-1.5">
				{items.map((item) => {
					const id = item.url.slice(1);
					const isSubheading = item.depth >= 3;

					return (
						<li
							key={item.url}
							className={cn(
								item.depth === 2 && "pl-0",
								item.depth === 3 && "pl-2.5",
								item.depth >= 4 && "pl-5",
							)}
						>
							<a
								href={item.url}
								data-active={activeId === id}
								className={cn(
									"before:-left-3.5 relative block font-sans tabular-nums leading-snug transition-colors before:absolute before:top-0.5 before:h-[calc(100%-0.25rem)] before:w-px before:bg-transparent before:transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 data-[active=true]:font-medium data-[active=true]:text-foreground data-[active=true]:before:bg-foreground",
									isSubheading
										? "text-[12px] text-muted-foreground/60"
										: "text-[13px] text-muted-foreground/80",
								)}
							>
								{item.title}
							</a>
						</li>
					);
				})}
			</ol>
		</nav>
	);
}
