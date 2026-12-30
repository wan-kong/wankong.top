import { useId } from "react";
import { cn } from "@/lib/utils";

type HikingRouteProps = {
	mountain: string;
	ascent: string;
	descent: string;
	summit?: string;
	elevation?: string | null;
	stamp?: string | null;
	distance?: string | null;
	elevationGain?: string | null;
	duration?: string | null;
	note?: string;
	className?: string;
};

export function HikingRoute({
	mountain,
	ascent,
	descent,
	summit = "SUMMIT",
	elevation,
	stamp,
	distance,
	elevationGain,
	duration,
	note,
	className,
}: HikingRouteProps) {
	const id = useId();
	const skyPatternId = `${id}-sky-wind`;
	const shadowPatternId = `${id}-shadow-cut`;
	const midPatternId = `${id}-mid-cut`;

	const badgeText = stamp ?? elevation ?? null;
	const stats = [
		distance ? { label: "DISTANCE / 距离", value: distance } : null,
		elevationGain ? { label: "ELEVATION / 爬升", value: elevationGain } : null,
		duration ? { label: "DURATION / 用时", value: duration } : null,
	].filter((item): item is { label: string; value: string } => item !== null);

	return (
		<section
			aria-label="徒步路线"
			className={cn("not-prose my-8 border border-border bg-card", className)}
		>
			<header className="flex items-center justify-between gap-4 border-b bg-muted/30 px-4 py-3">
				<span className="font-data text-[11px] text-muted-foreground uppercase tracking-[0.16em]">
					TRAIL
				</span>
				<span className="font-ui text-foreground/90 text-sm">
					{mountain}
					{elevation ? ` · ${elevation}` : null}
				</span>
			</header>

			<div className="p-3 sm:p-4">
				<div className="relative overflow-hidden border border-border">
					{badgeText ? (
						<span className="absolute top-2 right-2 z-10 border border-border bg-card px-2 py-0.5 font-data text-[10px] text-muted-foreground uppercase tabular-nums tracking-[0.14em]">
							{badgeText}
						</span>
					) : null}

					<svg
						aria-hidden="true"
						className="block h-36 w-full text-foreground sm:h-44"
						preserveAspectRatio="xMidYMid slice"
						viewBox="0 0 680 162"
					>
						<defs>
							<pattern
								height="8"
								id={skyPatternId}
								patternUnits="userSpaceOnUse"
								width="24"
							>
								<line
									stroke="currentColor"
									strokeOpacity="0.11"
									strokeWidth="1"
									x1="0"
									x2="14"
									y1="4"
									y2="4"
								/>
							</pattern>
							<pattern
								height="5"
								id={shadowPatternId}
								patternTransform="rotate(-32)"
								patternUnits="userSpaceOnUse"
								width="5"
							>
								<line
									stroke="currentColor"
									strokeOpacity="0.62"
									strokeWidth="2"
									x1="0"
									x2="0"
									y1="0"
									y2="5"
								/>
							</pattern>
							<pattern
								height="6"
								id={midPatternId}
								patternTransform="rotate(28)"
								patternUnits="userSpaceOnUse"
								width="6"
							>
								<line
									stroke="currentColor"
									strokeOpacity="0.22"
									strokeWidth="1.1"
									x1="0"
									x2="0"
									y1="0"
									y2="6"
								/>
							</pattern>
						</defs>

						{/* Wind / sky engraving lines */}
						<rect
							fill={`url(#${skyPatternId})`}
							height="162"
							width="680"
							x="0"
							y="0"
						/>

						{/* Pale winter sun / halo */}
						<circle
							cx="116"
							cy="40"
							fill="none"
							r="16"
							stroke="currentColor"
							strokeDasharray="2 3"
							strokeOpacity="0.25"
							strokeWidth="1"
						/>
						<circle
							cx="116"
							cy="40"
							fill="currentColor"
							fillOpacity="0.08"
							r="9"
						/>

						{/* Far ridge silhouette */}
						<path
							d="M 0 128 L 88 94 L 166 104 L 245 76 L 310 88 L 430 68 L 535 92 L 625 84 L 680 106 L 680 162 L 0 162 Z"
							fill="currentColor"
							fillOpacity="0.06"
							stroke="currentColor"
							strokeOpacity="0.28"
							strokeWidth="1"
						/>

						{/* Main mountain body */}
						<path
							d="M 105 162 L 195 114 L 256 86 L 302 52 L 328 34 L 348 40 L 368 32 L 398 54 L 444 82 L 516 118 L 598 162 Z"
							fill="var(--card)"
							stroke="currentColor"
							strokeLinejoin="miter"
							strokeWidth="1.75"
						/>

						{/* Lit left slope fine contour hatching */}
						<path
							d="M 162 162 L 222 118 L 280 78 L 328 34 L 348 40 L 332 74 L 292 112 L 258 162 Z"
							fill={`url(#${midPatternId})`}
						/>

						{/* Shaded right face woodcut hatching */}
						<path
							d="M 348 40 L 368 32 L 398 54 L 444 82 L 516 118 L 598 162 L 378 162 L 360 106 L 348 72 Z"
							fill={`url(#${shadowPatternId})`}
						/>

						{/* Summit rim & ridge line */}
						<path
							d="M 328 34 L 348 40 L 368 32"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.2"
						/>
						<path
							d="M 348 40 L 360 106 L 378 162"
							fill="none"
							stroke="currentColor"
							strokeOpacity="0.7"
							strokeWidth="1.2"
						/>

						{/* Ascent & descent dashed trail */}
						<path
							d="M 140 158 C 178 144, 206 132, 232 120 C 254 110, 268 92, 294 78 C 314 68, 326 48, 344 40"
							fill="none"
							stroke="currentColor"
							strokeDasharray="4 3"
							strokeWidth="1.6"
						/>
						<path
							d="M 368 36 C 394 56, 422 78, 456 102 C 492 126, 524 142, 560 158"
							fill="none"
							stroke="var(--card)"
							strokeDasharray="4 3"
							strokeWidth="2"
						/>

						{/* Foreground alpine pine forest silhouettes */}
						<g fill="currentColor" fillOpacity="0.88">
							<polygon points="18,162 28,128 38,162" />
							<polygon points="34,162 46,116 58,162" />
							<polygon points="52,162 62,134 72,162" />
							<polygon points="68,162 80,124 92,162" />
							<polygon points="88,162 96,140 104,162" />

							<polygon points="576,162 586,136 596,162" />
							<polygon points="592,162 606,120 620,162" />
							<polygon points="614,162 626,132 638,162" />
							<polygon points="634,162 648,114 662,162" />
							<polygon points="656,162 666,138 676,162" />
						</g>

						{/* Wind / snow strokes near summit */}
						<g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2">
							<line x1="274" x2="296" y1="30" y2="26" />
							<line x1="398" x2="424" y1="26" y2="22" />
							<line x1="418" x2="438" y1="38" y2="35" />
						</g>
					</svg>
				</div>
			</div>

			<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-border border-t px-4 py-3">
				<div>
					<span className="block font-data text-[10px] text-muted-foreground uppercase tracking-[0.14em]">
						↑ ASCENT
					</span>
					<span className="mt-0.5 block font-ui text-foreground/90 text-sm">
						{ascent}
					</span>
				</div>
				<div className="text-center">
					<span className="block font-data text-[10px] text-muted-foreground uppercase tracking-[0.14em]">
						▲ SUMMIT
					</span>
					<span className="mt-0.5 block font-ui text-foreground/90 text-sm">
						{summit}
					</span>
				</div>
				<div className="text-right">
					<span className="block font-data text-[10px] text-muted-foreground uppercase tracking-[0.14em]">
						DESCENT ↓
					</span>
					<span className="mt-0.5 block font-ui text-foreground/90 text-sm">
						{descent}
					</span>
				</div>
			</div>

			{stats.length > 0 ? (
				<dl className="flex flex-wrap border-border border-t">
					{stats.map((stat) => (
						<div
							className="min-w-0 flex-1 border-border border-r px-4 py-3 last:border-r-0"
							key={stat.label}
						>
							<dt className="font-data text-[10px] text-muted-foreground uppercase tracking-[0.12em]">
								{stat.label}
							</dt>
							<dd className="mt-1 font-data text-foreground/90 text-sm tabular-nums">
								{stat.value}
							</dd>
						</div>
					))}
				</dl>
			) : null}

			{note ? (
				<p className="border-border border-t px-4 py-3 text-muted-foreground text-xs leading-6">
					{note}
				</p>
			) : null}
		</section>
	);
}
