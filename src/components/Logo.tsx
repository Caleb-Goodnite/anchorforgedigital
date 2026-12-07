/** Anchorforge anchor mark. Strokes follow currentColor; the spark takes the accent. */
export default function Logo({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="164 84 464 688" aria-hidden="true" focusable="false">
			<g
				fill="none"
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="40"
			>
				<circle cx="392" cy="264" r="80" />
				<path d="M392 344V650" />
				<path d="M252 440H532" />
				<path d="M192 672C248 742 312 746 392 674C472 746 536 742 592 672" />
			</g>
			<path
				className="logo-spark"
				d="M560 96L576 128L616 144L576 160L560 192L544 160L504 144L544 128Z"
			/>
		</svg>
	);
}
