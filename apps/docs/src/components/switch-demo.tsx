"use client";

import { useState } from "react";
import { Switch } from "@wire-ui/react";
import s from "./switch-demo.module.css";

/** A real Wire UI Switch, with the markup it renders shown underneath. */
export function SwitchDemo() {
	const [checked, setChecked] = useState(false);

	return (
		<div className={s.card}>
			<div className={s.row}>
				<div>
					<div className={s.title}>Try it: flip the switch</div>
					<div className={s.sub}>
						The attribute changes. Your CSS does the rest.
					</div>
				</div>
				<Switch.Root
					checked={checked}
					onChange={setChecked}
					className={s.switch}
					aria-label="Demo switch"
				>
					<Switch.Thumb className={s.thumb} />
				</Switch.Root>
			</div>
			<pre className={s.code}>
				{'<button role="switch" aria-checked="'}
				<b>{String(checked)}</b>
				{'"'}
				{checked && <b> data-checked</b>}
				{">\n\n"}
				<span data-on={checked || undefined}>
					{".switch[data-checked] { background: indigo; }"}
				</span>
			</pre>
		</div>
	);
}
