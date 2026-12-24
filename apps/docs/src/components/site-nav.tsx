"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenuButton } from "./mobile-nav";
import { GitHubStars } from "./stats-badges";
import s from "./site-nav.module.css";

type MenuItem = {
	title: string;
	desc: string;
	href: string;
	/** Short mono label shown in the tile next to the item */
	tile?: string;
	tone?: "accent" | "inverse" | "plain";
};

type Menu = {
	id: string;
	label: string;
	groups: { heading: string; items: MenuItem[] }[];
};

const REPO = "https://github.com/wire-ui/wire-ui";

const MENUS: Menu[] = [
	{
		id: "product",
		label: "Product",
		groups: [
			{
				heading: "Build",
				items: [
					{
						title: "Components",
						desc: "70 unstyled building blocks, from Accordion to Virtualizer.",
						href: "/docs/components/accordion",
						tile: "UI",
						tone: "accent",
					},
					{
						title: "Hooks",
						desc: "35 hooks for the behaviour you would rather not rewrite.",
						href: "/docs/hooks",
						tile: "fn",
						tone: "accent",
					},
					{
						title: "React, Vue and Solid",
						desc: "The same components and the same API in all three.",
						href: "/docs/api-parity",
						tile: "x3",
						tone: "accent",
					},
				],
			},
			{
				heading: "Built for AI",
				items: [
					{
						title: "MCP server",
						desc: "Let Claude or Cursor look up the real API by itself.",
						href: "/docs/ai/mcp",
						tile: "MCP",
						tone: "inverse",
					},
					{
						title: "llms.txt",
						desc: "The full docs as plain text, ready for any model.",
						href: "/docs/ai/llms-txt",
						tile: "txt",
						tone: "inverse",
					},
					{
						title: "SKILL.md",
						desc: "Teach your assistant how your team writes code.",
						href: "/docs/ai/skill-md",
						tile: "md",
						tone: "inverse",
					},
				],
			},
			{
				heading: "In your editor",
				items: [
					{
						title: "VS Code extension",
						desc: "Autocomplete, hover docs and snippets.",
						href: "https://marketplace.visualstudio.com/items?itemName=wire-ui.wire-ui",
						tile: "VS",
						tone: "plain",
					},
					{
						title: "ESLint plugin",
						desc: "Catches parts used in the wrong place.",
						href: `${REPO}/tree/main/packages/eslint-plugin`,
						tile: "ES",
						tone: "plain",
					},
					{
						title: "TypeScript plugin",
						desc: "The same smarts in any editor that runs tsserver.",
						href: `${REPO}/tree/main/packages/typescript-plugin`,
						tile: "TS",
						tone: "plain",
					},
				],
			},
		],
	},
	{
		id: "resources",
		label: "Resources",
		groups: [
			{
				heading: "Learn",
				items: [
					{
						title: "Getting started",
						desc: "Install it and render your first component.",
						href: "/docs/getting-started",
					},
					{
						title: "Data attributes",
						desc: "How state shows up in your markup, and how to style it.",
						href: "/docs/data-attributes",
					},
					{
						title: "Accessibility",
						desc: "What we handle for you, and what is still yours.",
						href: "/docs/accessibility",
					},
				],
			},
			{
				heading: "Switching over",
				items: [
					{
						title: "From Radix",
						desc: "A side by side guide for Radix users.",
						href: "/docs/migrating-from-radix",
					},
					{
						title: "From shadcn/ui",
						desc: "Keep your styles, swap what is underneath.",
						href: "/docs/migrating-from-shadcn",
					},
					{
						title: "From Headless UI",
						desc: "What maps across, and what changes.",
						href: "/docs/migrating-from-headless-ui",
					},
				],
			},
			{
				heading: "Community",
				items: [
					{
						title: "GitHub",
						desc: "Read the source, open an issue, send a PR.",
						href: REPO,
					},
					{
						title: "X",
						desc: "Release notes and the odd demo, @wireuijs.",
						href: "https://x.com/wireuijs",
					},
					{
						title: "npm",
						desc: "Everything published under @wire-ui.",
						href: "https://www.npmjs.com/org/wire-ui",
					},
				],
			},
		],
	},
];

function isExternal(href: string) {
	return href.startsWith("http");
}

export function SiteNav() {
	const [open, setOpen] = useState<string | null>(null);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const active = MENUS.find((m) => m.id === open);

	return (
		<header
			className={s.header}
			onMouseLeave={() => setOpen(null)}
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
			}}
		>
			<div className={s.bar}>
				<Link
					href="/"
					className={s.logo}
				>
					<Image
						src="/images/logo/wire-ui-logo.svg"
						alt=""
						width={26}
						height={26}
						className={s.logoImg}
					/>
					Wire UI
				</Link>

				<nav
					className={s.links}
					aria-label="Main"
				>
					{MENUS.map((menu) => (
						<button
							key={menu.id}
							type="button"
							className={s.link}
							aria-expanded={open === menu.id}
							aria-controls={`nav-${menu.id}`}
							data-state={open === menu.id ? "open" : "closed"}
							onClick={() => setOpen(open === menu.id ? null : menu.id)}
							onMouseEnter={() => setOpen(menu.id)}
						>
							{menu.label}
							<ChevronIcon />
						</button>
					))}
					<Link
						href="/docs"
						className={s.link}
						onMouseEnter={() => setOpen(null)}
					>
						Docs
					</Link>
					<Link
						href="/#compare"
						className={s.link}
						onMouseEnter={() => setOpen(null)}
					>
						Compare
					</Link>
				</nav>

				<div className={s.actions}>
					<a
						href={REPO}
						target="_blank"
						rel="noopener noreferrer"
						className={s.github}
					>
						<GitHubIcon />
						GitHub
						<span className={s.stars}>
							<GitHubStars />
						</span>
					</a>
					<ThemeToggle className={s.iconBtn} />
					<Link
						href="/docs/getting-started"
						className={s.cta}
					>
						Get started
					</Link>
				</div>

				<div className={s.mobile}>
					<ThemeToggle className={s.iconBtn} />
					<MobileMenuButton className={s.iconBtn} />
				</div>
			</div>

			{active && (
				<div
					id={`nav-${active.id}`}
					key={active.id}
					className={s.panel}
				>
					<div className={s.panelInner}>
						{active.groups.map((group) => (
							<div
								key={group.heading}
								className={s.group}
							>
								<div className={s.groupHeading}>{group.heading}</div>
								{group.items.map((item) => (
									<a
										key={item.title}
										href={item.href}
										className={s.item}
										onClick={() => setOpen(null)}
										{...(isExternal(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
									>
										{item.tile && (
											<span
												className={s.tile}
												data-tone={item.tone}
												aria-hidden
											>
												{item.tile}
											</span>
										)}
										<span>
											<span className={s.itemTitle}>{item.title}</span>
											<span className={s.itemDesc}>{item.desc}</span>
										</span>
									</a>
								))}
							</div>
						))}
					</div>
				</div>
			)}
		</header>
	);
}

function ChevronIcon() {
	return (
		<svg
			className={s.chevron}
			width="12"
			height="12"
			viewBox="0 0 12 12"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.6"
			strokeLinecap="round"
			aria-hidden
		>
			<path d="M2.5 4.5 6 8l3.5-3.5" />
		</svg>
	);
}

function GitHubIcon() {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden
		>
			<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
		</svg>
	);
}
