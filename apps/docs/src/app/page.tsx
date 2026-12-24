import { Fragment } from "react";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteNav } from "../components/site-nav";
import { NpmDownloads } from "../components/stats-badges";
import { CountUp } from "../components/count-up";
import { LiveCodeWindow } from "../components/live-code-window";
import { SwitchDemo } from "../components/switch-demo";
import { FeatureMatrix } from "../components/feature-matrix";
import { METADATA } from "../data/benchmarks";
import s from "./page.module.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
});

const REPO = "https://github.com/wire-ui/wire-ui";

const PIPELINE = [
	{ title: "You ask", text: "Say what you want to build." },
	{ title: "It reads Wire UI", text: "Through MCP, llms.txt or SKILL.md." },
	{ title: "It writes the code", text: "With parts and props that exist." },
	{ title: "You style it", text: "Plain CSS on data-* attributes." },
	{ title: "You ship", text: "Minutes later, not hours." },
];

const AI_CARDS = [
	{
		tag: "MCP",
		title: "An MCP server",
		text: "Plug Wire UI into Claude, Cursor or any assistant that speaks MCP. It looks up components, parts and props by itself, so nothing is made up or out of date.",
		href: "/docs/ai/mcp",
	},
	{
		tag: "llms.txt",
		title: "Docs a model can read",
		text: "The whole docs site as plain text, at llms.txt and llms-full.txt. Your tools get clean, structured pages. No scraping, no half-rendered HTML.",
		href: "/docs/ai/llms-txt",
	},
	{
		tag: "SKILL.md",
		title: "Your conventions, written down once",
		text: "Describe how your team builds things in a SKILL.md. The assistant picks it up, and what it generates looks like your code from the first prompt.",
		href: "/docs/ai/skill-md",
	},
];

const FEATURES = [
	{
		title: "No styles, on purpose",
		desc: "Every component is a bare building block. How it looks is entirely up to you.",
	},
	{
		title: "Parts you can rearrange",
		desc: "Bigger components come as Component.Part pieces. Put them in whatever order your markup needs.",
	},
	{
		title: "State you can see",
		desc: "Hover, focus, open, disabled: each one shows up as a data-* attribute you can style.",
	},
	{
		title: "Bring your own element",
		desc: "asChild puts the behaviour on your element. Handy for router links and icon buttons.",
	},
	{
		title: "Validation is yours",
		desc: "Form components show the error state you give them. They never validate behind your back.",
	},
	{
		title: "One API, three frameworks",
		desc: "Learn it in React and you already know it in Vue and Solid.",
	},
];

const TOOLING = [
	{
		title: "VS Code extension",
		href: "https://marketplace.visualstudio.com/items?itemName=wire-ui.wire-ui",
		text: "Autocomplete, hover docs and snippets for every component and hook.",
	},
	{
		title: "ESLint plugin",
		href: `${REPO}/tree/main/packages/eslint-plugin`,
		text: "Flags a part used outside its parent before it reaches review. It catches the AI's mistakes as well as yours.",
	},
	{
		title: "TypeScript plugin",
		href: `${REPO}/tree/main/packages/typescript-plugin`,
		text: "The same editor smarts for anything that runs tsserver.",
	},
];

const jsxExample = (pkg: string) => `import { Dropdown } from '@wire-ui/${pkg}'

export const UserMenu = () => (
  <Dropdown.Root>
    <Dropdown.Trigger>Open menu</Dropdown.Trigger>
    <Dropdown.Menu>
      <a href="/profile">Profile</a>
      <a href="/settings">Settings</a>
      <a href="/signout">Sign out</a>
    </Dropdown.Menu>
  </Dropdown.Root>
)`;

const CODE = {
	react: jsxExample("react"),
	vue: `<script setup lang="ts">
import {
  DropdownRoot,
  DropdownTrigger,
  DropdownMenu,
} from '@wire-ui/vue'
</script>

<template>
  <DropdownRoot>
    <DropdownTrigger>Open menu</DropdownTrigger>
    <DropdownMenu>
      <a href="/profile">Profile</a>
      <a href="/settings">Settings</a>
      <a href="/signout">Sign out</a>
    </DropdownMenu>
  </DropdownRoot>
</template>`,
	solid: jsxExample("solid"),
};

const delay = (seconds: number) =>
	({ "--d": `${seconds}s` }) as React.CSSProperties;

const COMPONENT_NAMES = [
	["Accordion", "accordion"],
	["Combobox", "combobox"],
	["Command", "command"],
	["Date Picker", "date-picker"],
	["Dropdown", "dropdown"],
	["Modal", "modal"],
	["Popover", "popover"],
	["Select", "select"],
	["Slider", "slider"],
	["Tabs", "tabs"],
	["Toast", "toast"],
	["Tooltip", "tooltip"],
	["Tree View", "tree-view"],
	["Virtualizer", "virtualizer"],
];

const tag = (name: string) => <i>{name}</i>;

const DEMO_LINES: React.ReactNode[] = [
	<>
		<b>import</b> {"{ Dropdown }"} <b>from</b> {"'@wire-ui/react'"}
	</>,
	" ",
	<>&lt;{tag("Dropdown.Root")}&gt;</>,
	<>
		{"  "}&lt;{tag("Dropdown.Trigger")}&gt;Account&lt;/
		{tag("Dropdown.Trigger")}&gt;
	</>,
	<>
		{"  "}&lt;{tag("Dropdown.Menu")}&gt;
	</>,
	'    <a href="/profile">Profile</a>',
	'    <a href="/settings">Settings</a>',
	<>
		{"  "}&lt;/{tag("Dropdown.Menu")}&gt;
	</>,
	<>&lt;/{tag("Dropdown.Root")}&gt;</>,
];

export default function HomePage() {
	const FRAMEWORKS = [
		{ label: "React", pkg: "@wire-ui/react", icon: <ReactIcon /> },
		{ label: "Vue", pkg: "@wire-ui/vue", icon: <VueIcon /> },
		{ label: "Solid", pkg: "@wire-ui/solid", icon: <SolidIcon /> },
	];

	return (
		<div className={`${s.page} ${geist.variable} ${geistMono.variable}`}>
			<SiteNav />

			{/* ── Hero ─────────────────────────────────────────────── */}
			<section className={`${s.container} ${s.hero}`}>
				<div className={s.heroCopy}>
					<div className={`${s.heroBadge} ${s.rise}`}>
						<span className={s.heroBadgeDot} />
						Built for AI. Still made for people.
					</div>

					<h1
						className={`${s.heroTitle} ${s.rise}`}
						style={delay(0.08)}
					>
						Components your AI already knows how to use.
					</h1>

					<p
						className={`${s.heroSub} ${s.rise}`}
						style={delay(0.16)}
					>
						Wire UI is a set of unstyled, accessible components for
						React, Vue and Solid. It comes with an MCP server,
						llms.txt and a SKILL.md, so the assistant in your editor
						reads the real API instead of guessing at it.
					</p>

					<div
						className={`${s.heroCtas} ${s.rise}`}
						style={delay(0.24)}
					>
						<Link
							href="/docs/getting-started"
							className={s.ctaPrimary}
						>
							Get started
						</Link>
						<div className={s.install}>
							<span className={s.installPrompt}>$</span>
							npm i @wire-ui/react
						</div>
					</div>

					<div
						className={`${s.heroFrameworks} ${s.rise}`}
						style={delay(0.32)}
					>
						{FRAMEWORKS.map((fw) => (
							<a
								key={fw.pkg}
								href={`https://www.npmjs.com/package/${fw.pkg}`}
								target="_blank"
								rel="noopener noreferrer"
								className={s.frameworkPill}
							>
								{fw.icon}
								{fw.label}
								<span className={s.pillCount}>
									<NpmDownloads pkg={fw.pkg} />
								</span>
							</a>
						))}
					</div>
				</div>

				<div
					className={s.demoWrap}
					aria-hidden
				>
					<div
						className={`${s.demo} ${s.rise}`}
						style={delay(0.2)}
					>
						<div className={s.demoPrompt}>
							Build me an account menu with Wire UI
							<span className={s.caret} />
						</div>
						<div
							className={`${s.demoTool} ${s.rise}`}
							style={delay(0.9)}
						>
							<span className={s.demoToolTag}>MCP</span>
							Reading the Dropdown docs from Wire UI
							<svg
								className={s.demoToolCheck}
								width="16"
								height="16"
								viewBox="0 0 16 16"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M3.5 8.5 6.5 11.5 12.5 5" />
							</svg>
						</div>
						<pre className={s.demoCode}>
							{DEMO_LINES.map((line, i) => (
								<span
									key={i}
									className={s.rise}
									style={delay(1.5 + i * 0.15)}
								>
									{line}
								</span>
							))}
						</pre>
						<div
							className={`${s.demoNote} ${s.rise}`}
							style={delay(3)}
						>
							Right parts, right props, first try. You add the
							styles.
						</div>
					</div>
					<div className={`${s.chip} ${s.chipTop}`}>data-state=&quot;open&quot;</div>
					<div className={`${s.chip} ${s.chipBottom}`}>
						aria-expanded=&quot;true&quot;
					</div>
				</div>
			</section>

			{/* ── Component marquee ────────────────────────────────── */}
			<div className={s.marquee}>
				<div className={s.marqueeTrack}>
					{[0, 1].map((copy) =>
						COMPONENT_NAMES.map(([name, slug]) => (
							<Link
								key={`${copy}-${slug}`}
								href={`/docs/components/${slug}`}
								className={s.marqueeItem}
								aria-hidden={copy === 1 || undefined}
								tabIndex={copy === 1 ? -1 : undefined}
							>
								{name}
							</Link>
						)),
					)}
				</div>
			</div>

			{/* ── Stats ────────────────────────────────────────────── */}
			<section className={`${s.container} ${s.stats}`}>
				<div>
					<div className={s.statValue}>
						<CountUp value={70} />
					</div>
					<div className={s.statLabel}>components</div>
					<div className={s.statNote}>
						Every one of them in all three frameworks.
					</div>
				</div>
				<div>
					<div className={s.statValue}>
						<CountUp value={35} />
					</div>
					<div className={s.statLabel}>hooks</div>
					<div className={s.statNote}>
						The behaviour behind the components, on its own.
					</div>
				</div>
				<div>
					<div className={s.statValue}>
						<CountUp value={3} />
					</div>
					<div className={s.statLabel}>frameworks</div>
					<div className={s.statNote}>
						React, Vue and Solid, kept in step.
					</div>
				</div>
				<div>
					<div
						className={s.statValue}
						data-accent=""
					>
						0
					</div>
					<div className={s.statLabel}>lines of CSS shipped</div>
					<div className={s.statNote}>
						This one stays at zero. The look is yours.
					</div>
				</div>
			</section>

			{/* ── Built for AI ─────────────────────────────────────── */}
			<div
				id="ai"
				className={s.band}
			>
				<section className={`${s.container} ${s.section}`}>
					<div className={s.sectionHead}>
						<div className={s.eyebrow}>Built for AI</div>
						<h2 className={s.heading}>
							Your assistant reads the manual, so you don&apos;t
							have to paste it in.
						</h2>
						<p className={s.lede}>
							Most component libraries were written for people who
							read docs. We wrote ours for the tools that write
							your code as well.
						</p>
					</div>

					<ol className={s.pipeline}>
						{PIPELINE.map((step, i) => (
							<Fragment key={step.title}>
								{i > 0 && (
									<li
										className={s.wire}
										aria-hidden
									/>
								)}
								<li className={s.step}>
									<span className={s.stepNo}>0{i + 1}</span>
									<span className={s.stepTitle}>
										{step.title}
									</span>
									<span className={s.stepText}>
										{step.text}
									</span>
								</li>
							</Fragment>
						))}
					</ol>

					<div className={s.cards}>
						{AI_CARDS.map((card) => (
							<Link
								key={card.tag}
								href={card.href}
								className={s.card}
							>
								<span className={s.cardTag}>{card.tag}</span>
								<h3 className={s.cardTitle}>{card.title}</h3>
								<p className={s.cardText}>{card.text}</p>
								<span className={s.cardMore}>
									Read the guide →
								</span>
							</Link>
						))}
					</div>
				</section>
			</div>

			{/* ── Developer experience ─────────────────────────────── */}
			<section className={`${s.container} ${s.section} ${s.dx}`}>
				<div className={s.dxCol}>
					<div className={s.sectionHead}>
						<div className={s.eyebrow}>
							For the person at the keyboard
						</div>
						<h2 className={s.heading}>
							An API that stays out of your way.
						</h2>
						<p className={s.lede}>
							We handle the behaviour and the accessibility.
							Markup, styles and validation stay in your hands.
						</p>
					</div>
					<div className={s.features}>
						{FEATURES.map((f) => (
							<div key={f.title}>
								<div className={s.featureTitle}>{f.title}</div>
								<div className={s.featureText}>{f.desc}</div>
							</div>
						))}
					</div>
				</div>

				<div className={`${s.dxCol} ${s.dxDemos}`}>
					<LiveCodeWindow code={CODE} />
					<SwitchDemo />
				</div>
			</section>

			{/* ── Editor tooling ───────────────────────────────────── */}
			<section className={`${s.container} ${s.section} ${s.tooling}`}>
				<h2 className={s.subheading}>
					And it helps in your editor too.
				</h2>
				<div className={s.cards}>
					{TOOLING.map((tool) => (
						<a
							key={tool.title}
							href={tool.href}
							target="_blank"
							rel="noopener noreferrer"
							className={`${s.card} ${s.toolCard}`}
						>
							<div className={s.featureTitle}>{tool.title}</div>
							<p className={s.cardText}>{tool.text}</p>
						</a>
					))}
				</div>
			</section>

			{/* ── Comparison ───────────────────────────────────────── */}
			<div
				id="compare"
				className={s.band}
			>
				<section className={`${s.container} ${s.section}`}>
					<div className={s.sectionHead}>
						<div className={s.eyebrow}>How we compare</div>
						<h2 className={s.heading}>
							Side by side with the libraries you already know.
						</h2>
						<p className={s.lede}>
							These are all good libraries. Here is where we
							differ, including the places where we don&apos;t.
						</p>
					</div>
					<FeatureMatrix />
					<p className={s.footnote}>
						Data captured {METADATA.capturedAt}. Spot something
						wrong?{" "}
						<a
							href={`${REPO}/issues/new?title=Benchmark+correction&body=Which+library+or+feature+needs+updating%3F%0A%0A`}
							target="_blank"
							rel="noopener noreferrer"
						>
							Tell us and we&apos;ll fix it.
						</a>
					</p>
				</section>
			</div>

			{/* ── Community ────────────────────────────────────────── */}
			<section className={`${s.container} ${s.section} ${s.community}`}>
				<div className={s.sectionHead}>
					<h2 className={s.heading}>Come build it with us.</h2>
					<p className={s.lede}>
						Wire UI is open source and built in the open. Questions,
						bug reports and pull requests are all welcome.
					</p>
				</div>
				<div className={s.cards}>
					<a
						href={REPO}
						target="_blank"
						rel="noopener noreferrer"
						className={s.linkCard}
					>
						<span>
							<span className={s.linkCardTitle}>GitHub</span>
							<span className={s.linkCardSub}>
								wire-ui/wire-ui
							</span>
						</span>
						<ArrowIcon />
					</a>
					<a
						href="https://x.com/wireuijs"
						target="_blank"
						rel="noopener noreferrer"
						className={s.linkCard}
					>
						<span>
							<span className={s.linkCardTitle}>X</span>
							<span className={s.linkCardSub}>@wireuijs</span>
						</span>
						<ArrowIcon />
					</a>
				</div>
			</section>

			{/* ── Closing call to action ───────────────────────────── */}
			<section className={`${s.container} ${s.closing}`}>
				<div className={s.closingCard}>
					<div className={s.closingCopy}>
						<h2 className={s.heading}>
							Give your AI a component library it can actually
							read.
						</h2>
						<p className={s.closingText}>
							One install. Works with the assistant you already
							use.
						</p>
					</div>
					<div className={s.closingActions}>
						<div className={`${s.install} ${s.closingInstall}`}>
							<span className={s.installPrompt}>$</span>
							npm i @wire-ui/react
						</div>
						<Link
							href="/docs"
							className={s.ctaLight}
						>
							Read the docs
						</Link>
					</div>
				</div>
			</section>

			{/* ── Footer ───────────────────────────────────────────── */}
			<footer className={s.footer}>
				<div className={`${s.container} ${s.footerInner}`}>
					<span>Wire UI</span>
					<span>MIT License © {new Date().getFullYear()}</span>
				</div>
			</footer>
		</div>
	);
}

/* ── Icons ───────────────────────────────────────────────────── */
function ArrowIcon() {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<path d="M4 10h12M11 5l5 5-5 5" />
		</svg>
	);
}

function ReactIcon({ size = 16 }: { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="-11.5 -10.232 23 20.463"
			fill="currentColor"
			aria-hidden
		>
			<circle r="2.05" />
			<g stroke="currentColor" strokeWidth="1" fill="none">
				<ellipse rx="11" ry="4.2" />
				<ellipse rx="11" ry="4.2" transform="rotate(60)" />
				<ellipse rx="11" ry="4.2" transform="rotate(120)" />
			</g>
		</svg>
	);
}

function VueIcon({ size = 16 }: { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden
		>
			<path d="M2 3h3.5L12 14.5 18.5 3H22L12 21 2 3z" />
			<path d="M6.5 3H12l-6 10.5L2 3h4.5z" opacity="0.5" />
			<path d="M17.5 3H12l6 10.5L22 3h-4.5z" opacity="0.5" />
		</svg>
	);
}

function SolidIcon({ size = 16 }: { size?: number }) {
	return (
		<svg width={size} height={size} viewBox="0 0 166 155.3" aria-hidden>
			<path
				d="M163 35S110-4 69 5l-3 1c-6 2-11 5-14 9l-2 3-15 26 26 5c11 7 25 10 38 7l46 9 18-30z"
				fill="currentColor"
				opacity="0.5"
			/>
			<path
				d="M52 35l-4 1c-17 5-22 21-13 35 10 13 31 20 48 15l62-21S92 26 52 35z"
				fill="currentColor"
				opacity="0.7"
			/>
			<path
				d="M134 80a45 45 0 00-48-15L24 85 4 120l112 19 20-36c4-7 3-15-2-23z"
				fill="currentColor"
				opacity="0.85"
			/>
			<path
				d="M114 115a45 45 0 00-48-15L4 120s53 40 94 30l3-1c17-5 23-21 13-34z"
				fill="currentColor"
			/>
		</svg>
	);
}
