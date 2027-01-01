import { RiArrowRightUpLine, RiBox3Line } from "@remixicon/react";
import Link from "next/link";
import type { HTMLAttributes } from "react";
import { SplittingText } from "@/components/animate-ui/primitives/texts/splitting";
import { buttonVariants } from "@/components/ui/button";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { cn } from "@/lib/utils";
import { UserAvatar } from "../user-avatar/UserAvatar";

const HERO_DESCRIPTION_PARTS = [
	{ text: "只有你也想见我的时候", delay: 0, desktopOnly: false },
	{ text: "，", delay: 500, desktopOnly: true },
	{ text: "我们的相遇才有意义", delay: 550, desktopOnly: false },
	{ text: "。", delay: 1000, desktopOnly: true },
] as const;

function HeroUserAvatar({ className }: HTMLAttributes<HTMLDivElement>) {
	return (
		<div className={cn(className)}>
			<UserAvatar></UserAvatar>

			<div className="my-5">
				<div className="flex max-w-2xl flex-col items-start gap-1 text-left font-semibold font-ui text-xl leading-relaxed tracking-tight sm:flex-row sm:flex-wrap sm:gap-0 sm:font-mono sm:text-2xl sm:leading-tight sm:tracking-normal">
					{HERO_DESCRIPTION_PARTS.map((part) => (
						<span
							key={part.text}
							className={cn(
								"relative",
								part.desktopOnly ? "hidden sm:inline-block" : "inline-block",
							)}
						>
							<SplittingText
								text={part.text}
								aria-hidden="true"
								className="block text-neutral-200 dark:text-neutral-800"
								disableAnimation
							/>
							<SplittingText
								text={part.text}
								className="absolute inset-0"
								type="chars"
								delay={part.delay}
								inView
								initial={{ y: 0, opacity: 0, x: 0, filter: "blur(10px)" }}
								animate={{ y: 0, opacity: 1, x: 0, filter: "blur(0px)" }}
								transition={{ duration: 0.4, ease: "easeOut" }}
							/>
						</span>
					))}
				</div>
			</div>
		</div>
	);
}

export function HomeHero() {
	return (
		<section className="pt-10 pb-14 sm:pt-16">
			<div className="flex items-center gap-2 text-muted-foreground text-sm">
				<div>
					你好，这里是 <span className="font-bold text-primary">晚空</span> /{" "}
					<EncryptedText
						text="Wankong"
						className="font-bold text-primary"
					></EncryptedText>{" "}
				</div>
			</div>
			<HeroUserAvatar className="mt-8" />
			<div className="mt-6 flex flex-wrap gap-3">
				<Link
					href="/blog"
					className={cn(buttonVariants({ size: "lg" }), "gap-2")}
				>
					阅读博客
					<RiArrowRightUpLine className="size-4" />
				</Link>
				<Link
					href="/products"
					className={cn(
						buttonVariants({ variant: "outline", size: "lg" }),
						"gap-2",
					)}
				>
					查看产品
					<RiBox3Line className="size-4" />
				</Link>
			</div>
		</section>
	);
}
