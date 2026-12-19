"use client";

import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `value` the first time it scrolls into view. */
export function CountUp({
	value,
	duration = 1600,
}: {
	value: number;
	duration?: number;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	// Server render and reduced motion both show the final value.
	const [n, setN] = useState(value);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		setN(0);
		let raf = 0;
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				io.disconnect();
				const start = performance.now();
				const step = (now: number) => {
					const k = Math.min(1, (now - start) / duration);
					setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
					if (k < 1) raf = requestAnimationFrame(step);
				};
				raf = requestAnimationFrame(step);
			},
			{ threshold: 0.4 },
		);
		io.observe(el);

		return () => {
			io.disconnect();
			cancelAnimationFrame(raf);
		};
	}, [value, duration]);

	return <span ref={ref}>{n}</span>;
}
