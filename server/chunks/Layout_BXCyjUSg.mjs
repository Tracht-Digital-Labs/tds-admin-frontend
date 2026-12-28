import { _ as InvalidComponentArgs, t as AstroError } from "./errors_C31JmGjG.mjs";
import { _ as addAttribute, b as unescapeHTML, h as renderHead, i as renderComponent, m as maybeRenderHead, p as renderTemplate, t as renderTransition, u as renderSlot, v as defineScriptVars, x as createRenderInstruction } from "./server_Dts3383k.mjs";
import { t as createAstro } from "./compiler_Cp_N-eXU.mjs";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { flushSync } from "react-dom";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-KFV6H645.js
function escapeXml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
var NAVY = "#050f68";
var BORDEAUX = "#820933";
var CORAL = "#ff7a9c";
var SAND = "#f4efe6";
var SCHEMES = [
	[
		NAVY,
		CORAL,
		BORDEAUX,
		"#ffffff"
	],
	[
		SAND,
		NAVY,
		CORAL,
		NAVY
	],
	[
		BORDEAUX,
		CORAL,
		NAVY,
		"#ffffff"
	],
	[
		"#0b0a07",
		CORAL,
		NAVY,
		"#ffffff"
	],
	[
		SAND,
		BORDEAUX,
		NAVY,
		BORDEAUX
	],
	[
		NAVY,
		"#ffffff",
		CORAL,
		CORAL
	]
];
function placeholderHash(seed) {
	const text = String(seed);
	let h = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function tdsPlaceholderSvg({ seed, width = 1200, height = 750, monogram }) {
	const h = placeholderHash(seed);
	const [ground, main, second, line] = SCHEMES[h % SCHEMES.length];
	const u = Math.min(width, height);
	const flipX = h >> 3 & 1;
	const flipY = h >> 4 & 1;
	const x = (value) => flipX ? width - value : value;
	const y = (value) => flipY ? height - value : value;
	const capW = u * .95;
	const capH = u * .36;
	const capX = x(width * .72) - capW / 2;
	const capY = y(height * .78) - capH / 2;
	const rings = [
		1,
		2,
		3,
		4
	].map((step) => {
		const off = step * u * .022;
		return `<rect x="${(capX - off).toFixed(1)}" y="${(capY - off).toFixed(1)}" width="${capW.toFixed(1)}" height="${capH.toFixed(1)}" rx="${(capH / 2).toFixed(1)}" fill="none" stroke="${line}" stroke-opacity="${(.42 - step * .07).toFixed(2)}" stroke-width="${(u * .004).toFixed(1)}"/>`;
	}).join("");
	const capsule = `<rect x="${capX.toFixed(1)}" y="${capY.toFixed(1)}" width="${capW.toFixed(1)}" height="${capH.toFixed(1)}" rx="${(capH / 2).toFixed(1)}" fill="${main}"/>`;
	const r = u * (.32 + (h >> 6) % 12 / 100);
	const cx = x(0);
	const cy = y(0);
	const quarter = `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${second}"/><circle cx="${cx}" cy="${cy}" r="${(r * 1.28).toFixed(1)}" fill="none" stroke="${line}" stroke-opacity="0.3" stroke-width="${(u * .004).toFixed(1)}"/>`;
	const barH = u * .022;
	const barLeft = flipX ? width * .08 : width * .6;
	const barTop = flipY ? height * .84 : height * .14;
	const bars = [
		[
			0,
			u * .2,
			line
		],
		[
			u * .225,
			u * .09,
			main
		],
		[
			u * .34,
			u * .045,
			second
		]
	].map(([offset, w, colour]) => `<rect x="${(barLeft + offset).toFixed(1)}" y="${barTop.toFixed(1)}" width="${w.toFixed(1)}" height="${barH.toFixed(1)}" rx="${(barH / 2).toFixed(1)}" fill="${colour}"/>`).join("");
	const letters = monogram?.trim().slice(0, 2);
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"><rect width="${width}" height="${height}" fill="${ground}"/>${quarter}${rings}${capsule}${bars}${letters ? `<text x="${width / 2}" y="${height / 2}" dy=".35em" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="${(u * .34).toFixed(1)}" fill="${line}" fill-opacity="0.9">${escapeXml(letters)}</text>` : ""}</svg>`;
}
function tdsPlaceholder(options) {
	return `data:image/svg+xml,${encodeURIComponent(tdsPlaceholderSvg(options))}`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-JQBEG2B3.js
var SEMANTIC_CHIP_VARIANTS = [
	"neutral",
	"success",
	"warning",
	"danger",
	"info"
];
var CATEGORICAL_CHIP_VARIANTS = [
	"cat-violet",
	"cat-teal",
	"cat-amber",
	"cat-rose",
	"cat-cyan"
];
var CHIP_VARIANTS = [...SEMANTIC_CHIP_VARIANTS, ...CATEGORICAL_CHIP_VARIANTS];
var CHIP_ALIASES = {
	violet: "cat-violet",
	purple: "cat-violet",
	teal: "cat-teal",
	green: "success",
	amber: "cat-amber",
	orange: "cat-amber",
	yellow: "warning",
	rose: "cat-rose",
	pink: "cat-rose",
	red: "danger",
	cyan: "cat-cyan",
	blue: "info",
	grey: "neutral",
	gray: "neutral"
};
var VARIANT_SET = new Set(CHIP_VARIANTS);
function resolveChipVariant(color, fallback = "neutral") {
	const key = (color ?? "").trim().toLowerCase();
	if (VARIANT_SET.has(key)) return `chip--${key}`;
	const aliased = CHIP_ALIASES[key];
	if (aliased) return `chip--${aliased}`;
	return `chip--${fallback}`;
}
var TOAST_VARIANT_SET = /* @__PURE__ */ new Set([
	"success",
	"warning",
	"danger",
	"info"
]);
function resolveToastVariant(variant, fallback = "info") {
	const key = (variant ?? "").trim().toLowerCase();
	return TOAST_VARIANT_SET.has(key) ? key : fallback;
}
var THEME_STORAGE_KEY = "tds-theme";
var THEME_ATTRIBUTE = "data-theme";
var THEME_CHANGE_EVENT = "tds:theme-change";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-OKH5DCVM.js
var TOAST_EVENT = "tds:toast";
var TOAST_DURATIONS = {
	success: 4e3,
	info: 5e3,
	warning: 8e3,
	danger: 1e4
};
function showToast(detail) {
	if (typeof window === "undefined") return;
	const w = window;
	const normalised = {
		...detail,
		variant: resolveToastVariant(detail.variant)
	};
	try {
		w.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: normalised }));
	} catch {}
	try {
		if (!w.__tdsToastReady) (w.__tdsToastQueue ??= []).push(normalised);
	} catch {}
}
var raise = (variant) => (message, opts = {}) => showToast({
	...opts,
	variant,
	message
});
var toast = {
	success: raise("success"),
	warning: raise("warning"),
	danger: raise("danger"),
	info: raise("info")
};
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-5OYAWIY6.js
function localeOf(lang = "de") {
	return lang === "en" ? "en-GB" : "de-DE";
}
var DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;
function parseDate(value, opts = {}) {
	if (value === null || value === void 0 || value === "") return null;
	if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
	if (typeof value === "number") {
		const d2 = new Date(value);
		return Number.isNaN(d2.getTime()) ? null : d2;
	}
	const raw = value.trim();
	const day = DATE_ONLY.exec(raw);
	if (day) return new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3]));
	let iso = raw.replace(" ", "T");
	if (opts.utc && /T\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(iso)) iso += "Z";
	const d = new Date(iso);
	return Number.isNaN(d.getTime()) ? null : d;
}
function dateParts(style) {
	if (style === "numeric") return {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	};
	return { dateStyle: style };
}
function formatDate(value, opts = {}) {
	const d = parseDate(value, opts);
	if (!d) return opts.fallback ?? "—";
	return new Intl.DateTimeFormat(localeOf(opts.lang), {
		...dateParts(opts.style ?? "numeric"),
		...opts.timeZone ? { timeZone: opts.timeZone } : {}
	}).format(d);
}
function formatDateTime(value, opts = {}) {
	const d = parseDate(value, opts);
	if (!d) return opts.fallback ?? "—";
	const style = opts.style ?? "numeric";
	const parts = style === "numeric" ? {
		...dateParts(style),
		hour: "2-digit",
		minute: "2-digit"
	} : {
		dateStyle: style,
		timeStyle: "short"
	};
	return new Intl.DateTimeFormat(localeOf(opts.lang), {
		...parts,
		...opts.timeZone ? { timeZone: opts.timeZone } : {}
	}).format(d);
}
function formatIsoDay(iso, fallback = "—") {
	if (!iso) return fallback;
	const day = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim());
	return day ? `${day[3]}.${day[2]}.${day[1]}` : fallback;
}
function formatCents(cents, opts = {}) {
	if (cents === null || cents === void 0 || !Number.isFinite(cents)) return opts.fallback ?? "—";
	const currency = opts.currency ?? "EUR";
	try {
		return new Intl.NumberFormat(localeOf(opts.lang), {
			style: "currency",
			currency
		}).format(cents / 100);
	} catch {
		return `${(cents / 100).toFixed(2)} ${currency}`;
	}
}
function formatPrice(cents, currency, lang = "de") {
	return formatCents(cents, {
		currency,
		lang
	});
}
function parseEuros(raw, opts = {}) {
	const s = (raw ?? "").trim().replace(/[\s €]/g, "");
	if (s === "") return null;
	const normalised = s.includes(",") ? s.replace(/\./g, "").replace(",", ".") : s;
	const m = /^(\d+)(?:\.(\d+))?$/.exec(normalised);
	if (!m) return null;
	const decimals = m[2] ?? "";
	if (decimals.length > 2 && !opts.round) return null;
	const cents = Number(m[1]) * 100 + Number(decimals.slice(0, 2).padEnd(2, "0"));
	return decimals.length > 2 && Number(decimals[2]) >= 5 ? cents + 1 : cents;
}
function centsToEuroInput(cents, lang = "de") {
	if (cents === null || cents === void 0 || !Number.isFinite(cents)) return "";
	const text = (cents / 100).toFixed(2);
	return lang === "de" ? text.replace(".", ",") : text;
}
function formatBytes(bytes, lang = "de", digits = 1) {
	const units = [
		"B",
		"KB",
		"MB",
		"GB"
	];
	let v = Math.max(0, bytes);
	let u = 0;
	const shown = (n, unit) => Number(n.toFixed(unit === 0 ? 0 : digits));
	while (shown(v, u) >= 1024 && u < units.length - 1) {
		v /= 1024;
		u++;
	}
	const d = u === 0 ? 0 : digits;
	return `${v.toLocaleString(localeOf(lang), {
		minimumFractionDigits: d,
		maximumFractionDigits: d
	})} ${units[u]}`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-CKIWAE4V.js
var PREFS_COOKIE = "tds_prefs";
var PREFS_CHANGE_EVENT = "tds:prefs-change";
var MAX_AGE = 31536e3;
var PREF_VALUES = {
	theme: [
		"light",
		"dark",
		"system"
	],
	locale: ["de", "en"],
	reader_zoom: [
		"0.9",
		"1",
		"1.1",
		"1.25",
		"1.4"
	],
	reader_sidenav: ["open", "collapsed"],
	reader_toc: ["open", "collapsed"]
};
function sanitizePrefs(raw) {
	if (typeof raw !== "object" || raw === null) return {};
	const out = {};
	for (const key of Object.keys(PREF_VALUES)) {
		const value = raw[key];
		const asString = typeof value === "number" ? String(value) : value;
		if (typeof asString === "string" && PREF_VALUES[key].includes(asString)) out[key] = asString;
	}
	return out;
}
function prefsCookieDomain(hostname) {
	const host = hostname.toLowerCase();
	return host === "tracht-digital.de" || host.endsWith(".tracht-digital.de") ? ".tracht-digital.de" : null;
}
function parsePrefsCookie(cookieString) {
	const match = cookieString.match(new RegExp(`(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)`));
	if (!match) return {};
	try {
		return sanitizePrefs(JSON.parse(decodeURIComponent(match[1])));
	} catch {
		return {};
	}
}
function readPrefsCookie() {
	if (typeof document === "undefined") return {};
	try {
		return parsePrefsCookie(document.cookie);
	} catch {
		return {};
	}
}
function writePrefsCookie(partial, options = {}) {
	const next = { ...readPrefsCookie() };
	for (const [key, value] of Object.entries(partial)) if (value === void 0) delete next[key];
	else next[key] = value;
	const clean = sanitizePrefs(next);
	if (typeof document !== "undefined") try {
		const domain = prefsCookieDomain(location.hostname);
		document.cookie = `${PREFS_COOKIE}=${encodeURIComponent(JSON.stringify(clean))}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax` + (domain ? `; Domain=${domain}` : "") + (location.protocol === "https:" ? "; Secure" : "");
	} catch {}
	if (options.announce !== false && typeof window !== "undefined") try {
		window.dispatchEvent(new CustomEvent(PREFS_CHANGE_EVENT, { detail: clean }));
	} catch {}
	return clean;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-UZIKSVJG.js
var DARK_QUERY = "(prefers-color-scheme: dark)";
var hasDocument = () => typeof document !== "undefined";
function systemTheme() {
	try {
		return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
	} catch {
		return "light";
	}
}
function resolveTheme(preference) {
	return preference === "system" ? systemTheme() : preference;
}
function readThemePreference() {
	try {
		const saved = localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === "light" || saved === "dark") return saved;
	} catch {}
	const shared = readPrefsCookie().theme;
	if (shared === "light" || shared === "dark") return shared;
	return "system";
}
function currentTheme() {
	if (!hasDocument()) return "light";
	return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
function applyThemePreference(preference, options = {}) {
	const theme = resolveTheme(preference);
	try {
		if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
		else localStorage.setItem(THEME_STORAGE_KEY, preference);
	} catch {}
	writePrefsCookie({ theme: preference }, { announce: options.announce });
	if (hasDocument()) document.documentElement.setAttribute(THEME_ATTRIBUTE, theme);
	if (options.announce !== false && typeof window !== "undefined") try {
		const detail = {
			preference,
			theme
		};
		window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail }));
	} catch {}
	return theme;
}
function onThemeChange(handler) {
	if (typeof window === "undefined") return () => {};
	const listener = (event) => {
		const detail = event.detail;
		if (detail) handler(detail);
	};
	window.addEventListener(THEME_CHANGE_EVENT, listener);
	return () => window.removeEventListener(THEME_CHANGE_EVENT, listener);
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-37JAZLHG.js
var ease = [
	.2,
	.8,
	.2,
	1
];
var cssEase = {
	out: `cubic-bezier(${ease.join(", ")})`,
	inOut: `cubic-bezier(${[
		.4,
		0,
		.2,
		1
	].join(", ")})`
};
var durations = {
	fast: 160,
	base: 200,
	slow: 320
};
var transitions = {
	fast: {
		duration: durations.fast / 1e3,
		ease
	},
	base: {
		duration: durations.base / 1e3,
		ease
	},
	slow: {
		duration: durations.slow / 1e3,
		ease
	}
};
var spring = {
	type: "spring",
	bounce: 0,
	visualDuration: durations.slow / 1e3
};
var presence = {
	enter: {
		opacity: 0,
		y: 4
	},
	shown: {
		opacity: 1,
		y: 0,
		transition: transitions.base
	},
	exit: {
		opacity: 0,
		y: -4,
		transition: transitions.fast
	}
};
var listItem = {
	enter: {
		opacity: 0,
		x: -8
	},
	shown: {
		opacity: 1,
		x: 0,
		transition: transitions.base
	},
	exit: {
		opacity: 0,
		x: 8,
		transition: transitions.fast
	}
};
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-DQ3T2NT7.js
var PINNED = [
	"transform",
	"translate",
	"rotate",
	"scale",
	"opacity"
];
function collectPins() {
	const pins = /* @__PURE__ */ new Map();
	for (const animation of document.getAnimations?.() ?? []) {
		const effect = animation.effect;
		const element = effect?.target;
		if (!element) continue;
		if ("transitionProperty" in animation) continue;
		const iterations = effect.getComputedTiming?.().iterations ?? 1e400;
		const timeBased = typeof DocumentTimeline === "undefined" || !animation.timeline || animation.timeline instanceof DocumentTimeline;
		const frames = Number.isFinite(iterations) && timeBased && animation.playState === "running" ? effect.getKeyframes?.() ?? [] : [];
		const last = frames[frames.length - 1];
		if (last && PINNED.some((key) => key in last)) {
			if (!pins.has(element)) pins.set(element, last);
		} else pins.set(element, "current");
	}
	return pins;
}
function syncCloneState(original, copy, pins, scrolled, twins) {
	twins.set(original, copy);
	if (original.scrollLeft || original.scrollTop) scrolled.push([
		copy,
		original.scrollLeft,
		original.scrollTop
	]);
	const pin = pins.get(original);
	if (pin && (copy instanceof HTMLElement || copy instanceof SVGElement)) {
		const style = copy.style;
		if (pin === "current") {
			const cs = getComputedStyle(original);
			for (const key of PINNED) style.setProperty(key, cs[key]);
		} else for (const key of PINNED) {
			const value = pin[key];
			if (value != null) style.setProperty(key, String(value));
		}
	}
	const a = original.children;
	const b = copy.children;
	for (let i = 0; i < a.length && i < b.length; i++) syncCloneState(a[i], b[i], pins, scrolled, twins);
}
function mirrorAttributes(twins) {
	if (typeof MutationObserver === "undefined") return () => {};
	const observer = new MutationObserver((records) => {
		for (const record of records) {
			const copy = twins.get(record.target);
			const name = record.attributeName;
			if (!copy || !name || name === "name") continue;
			const value = record.target.getAttribute(name);
			if (value === null) copy.removeAttribute(name);
			else copy.setAttribute(name, value);
		}
	});
	observer.observe(document.body, {
		attributes: true,
		subtree: true
	});
	return () => observer.disconnect();
}
function buildClone(target) {
	const page = document.createElement("div");
	page.className = "tds-theme-preview__page";
	page.setAttribute("data-theme", target);
	const pins = collectPins();
	const scrolled = [];
	const twins = /* @__PURE__ */ new Map();
	for (const node of Array.from(document.body.children)) {
		if (node instanceof HTMLElement && node.classList.contains("tds-theme-preview")) continue;
		if (node.tagName === "SCRIPT" || node.tagName === "LINK") continue;
		if (node instanceof HTMLElement && node.dataset.themePreview === "skip") continue;
		const copy = node.cloneNode(true);
		syncCloneState(node, copy, pins, scrolled, twins);
		page.appendChild(copy);
	}
	for (const stray of page.querySelectorAll("script, link, [name], [data-theme-preview=\"skip\"], .tds-hover-tip")) {
		if (stray.tagName === "SCRIPT" || stray.tagName === "LINK" || stray.classList.contains("tds-hover-tip") || stray.dataset?.themePreview === "skip") {
			stray.remove();
			continue;
		}
		stray.removeAttribute("name");
	}
	page.inert = true;
	const restoreScroll = () => {
		for (const [copy, left, top] of scrolled) copy.scrollTo?.({
			left,
			top,
			behavior: "instant"
		});
	};
	return {
		page,
		restoreScroll,
		twins
	};
}
function attachThemeToggle(button, { commit = (apply) => apply() } = {}) {
	let preview = null;
	let frame = 0;
	let removeTimer = 0;
	let point = {
		x: 0,
		y: 0
	};
	let stopMirror = () => {};
	const alignClone = () => {
		const page = preview?.firstElementChild;
		if (page) page.style.top = `${-window.scrollY}px`;
	};
	const paintPreview = () => {
		frame = 0;
		if (!preview) return;
		preview.style.setProperty("--tds-theme-preview-x", `${point.x}px`);
		preview.style.setProperty("--tds-theme-preview-y", `${point.y}px`);
	};
	const trackPointer = (event) => {
		point = {
			x: event.clientX,
			y: event.clientY
		};
		if (!preview || frame) return;
		frame = requestAnimationFrame(paintPreview);
	};
	const discardPreview = () => {
		if (removeTimer) {
			clearTimeout(removeTimer);
			removeTimer = 0;
		}
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		stopMirror();
		stopMirror = () => {};
		preview?.remove();
		preview = null;
	};
	const closePreview = () => {
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		if (!preview || removeTimer) return;
		preview.removeAttribute("data-visible");
		const fade = parseFloat(getComputedStyle(preview).transitionDuration) || .2;
		removeTimer = window.setTimeout(discardPreview, fade * 1e3 + 40);
	};
	const openPreview = (event) => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let el = preview;
		if (el) {
			if (removeTimer) {
				clearTimeout(removeTimer);
				removeTimer = 0;
			}
		} else {
			el = document.createElement("div");
			el.className = "tds-theme-preview";
			el.setAttribute("aria-hidden", "true");
			const clone = buildClone(currentTheme() === "dark" ? "light" : "dark");
			el.appendChild(clone.page);
			document.body.appendChild(el);
			clone.restoreScroll();
			stopMirror = mirrorAttributes(clone.twins);
			preview = el;
		}
		point = {
			x: event.clientX,
			y: event.clientY
		};
		paintPreview();
		alignClone();
		const target = el;
		requestAnimationFrame(() => {
			if (preview === target) target.setAttribute("data-visible", "true");
		});
	};
	const flip = () => {
		const next = currentTheme() === "dark" ? "light" : "dark";
		for (const icon of button.querySelectorAll("svg")) icon.classList.add("tds-theme-toggle__icon--turn");
		closePreview();
		const apply = () => commit(() => applyThemePreference(next));
		const startViewTransition = document.startViewTransition;
		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!startViewTransition || prefersReduced) {
			apply();
			return;
		}
		if (window.matchMedia("(pointer: coarse)").matches) {
			startViewTransition.call(document, apply).ready.then(() => {
				document.documentElement.animate([
					{ transform: "translateY(-100%)" },
					{
						transform: "translateY(1.5%)",
						offset: .78
					},
					{ transform: "translateY(0)" }
				], {
					duration: 560,
					easing: cssEase.out,
					pseudoElement: "::view-transition-new(root)"
				});
				document.documentElement.animate({ transform: ["translateY(0)", "translateY(10%)"] }, {
					duration: 560,
					easing: cssEase.inOut,
					pseudoElement: "::view-transition-old(root)"
				});
			});
			return;
		}
		const rect = button.getBoundingClientRect();
		const x = rect.left + rect.width / 2;
		const y = rect.top + rect.height / 2;
		const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
		startViewTransition.call(document, apply).ready.then(() => {
			document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] }, {
				duration: 480,
				easing: cssEase.inOut,
				pseudoElement: "::view-transition-new(root)"
			});
		});
	};
	const onScroll = () => {
		if (preview) alignClone();
	};
	button.addEventListener("click", flip);
	button.addEventListener("pointerenter", openPreview);
	button.addEventListener("pointermove", trackPointer);
	button.addEventListener("pointerleave", closePreview);
	button.addEventListener("pointercancel", closePreview);
	button.addEventListener("blur", closePreview);
	window.addEventListener("scroll", onScroll, { passive: true });
	return () => {
		window.removeEventListener("scroll", onScroll);
		button.removeEventListener("click", flip);
		button.removeEventListener("pointerenter", openPreview);
		button.removeEventListener("pointermove", trackPointer);
		button.removeEventListener("pointerleave", closePreview);
		button.removeEventListener("pointercancel", closePreview);
		button.removeEventListener("blur", closePreview);
		discardPreview();
	};
}
var MOON_PATH = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";
var SUN_RAYS = [
	[
		12,
		2,
		12,
		5
	],
	[
		12,
		19,
		12,
		22
	],
	[
		2,
		12,
		5,
		12
	],
	[
		19,
		12,
		22,
		12
	],
	[
		4.93,
		4.93,
		6.99,
		6.99
	],
	[
		17.01,
		17.01,
		19.07,
		19.07
	],
	[
		4.93,
		19.07,
		6.99,
		17.01
	],
	[
		17.01,
		6.99,
		19.07,
		4.93
	]
];
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-2UNEGEQK.js
function ThemeToggle({ labelToDark = "Auf Dunkel umschalten", labelToLight = "Auf Hell umschalten" } = {}) {
	const [theme, setTheme] = useState("light");
	const [mounted, setMounted] = useState(false);
	const [flipped, setFlipped] = useState(false);
	const buttonRef = useRef(null);
	useEffect(() => {
		const current = document.documentElement.getAttribute(THEME_ATTRIBUTE);
		setTheme(current === "dark" ? "dark" : "light");
		setMounted(true);
		return onThemeChange((detail) => setTheme(detail.theme));
	}, []);
	useEffect(() => {
		const button = buttonRef.current;
		if (!button) return;
		return attachThemeToggle(button, { commit: (apply) => flushSync(() => {
			setFlipped(true);
			apply();
		}) });
	}, []);
	const dark = mounted && theme === "dark";
	const label = dark ? labelToLight : labelToDark;
	const turn = flipped ? " tds-theme-toggle__icon--turn" : "";
	return /* @__PURE__ */ jsxs("button", {
		ref: buttonRef,
		type: "button",
		"aria-label": label,
		title: label,
		className: "tds-theme-toggle inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-black/5 active:bg-black/10 transition-colors cursor-pointer",
		children: [/* @__PURE__ */ jsx("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: `${dark ? "hidden" : "block"}${turn}`,
			children: /* @__PURE__ */ jsx("path", { d: MOON_PATH })
		}), /* @__PURE__ */ jsxs("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: `${dark ? "block" : "hidden"}${turn}`,
			children: [/* @__PURE__ */ jsx("circle", {
				cx: "12",
				cy: "12",
				r: "4"
			}), SUN_RAYS.map(([x1, y1, x2, y2]) => /* @__PURE__ */ jsx("line", {
				x1,
				y1,
				x2,
				y2
			}, `${x1}-${y1}`))]
		})]
	});
}
var STATE_KEY = /* @__PURE__ */ Symbol.for("@tracht-digital-labs/tds-shared:api-state");
var state = (() => {
	const host = globalThis;
	const existing = host[STATE_KEY];
	if (existing !== void 0) return existing;
	const fresh = {
		cached: null,
		runtimePromise: null,
		runtimeValue: null,
		onUnauthorized: null,
		headersProvider: null
	};
	host[STATE_KEY] = fresh;
	return fresh;
})();
var trimEnd = (value) => value.replace(/\/+$/, "");
var RUNTIME_CONFIG_PATH = "/tds-runtime.json";
async function runtimeConfig() {
	if (state.runtimePromise !== null) return state.runtimePromise;
	if (typeof document === "undefined" || typeof fetch !== "function") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	let declared = "";
	try {
		declared = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	if (declared.trim() !== "") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	state.runtimePromise = (async () => {
		try {
			const res = await fetch(RUNTIME_CONFIG_PATH, {
				credentials: "same-origin",
				headers: { Accept: "application/json" },
				signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(3e3) : void 0
			});
			if (!res.ok) return null;
			if (!(res.headers.get("content-type") ?? "").includes("json")) return null;
			const parsed = await res.json();
			if (parsed === null || typeof parsed !== "object") return null;
			const config = parsed;
			if (typeof config.apiBase === "string" && config.apiBase !== "") state.cached = trimEnd(config.apiBase);
			state.runtimeValue = config;
			return config;
		} catch {
			return null;
		}
	})();
	return state.runtimePromise;
}
function apiBase() {
	if (state.cached !== null) return state.cached;
	const env = typeof import.meta !== "undefined" ? Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"PUBLIC_FRONTEND_TARGET": "admin",
		"SITE": void 0,
		"SSR": true
	}, {
		_: "/opt/hostedtoolcache/node/22.24.0/x64/bin/npm",
		PATH: "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.bin:/home/runner/work/tds-admin-frontend/node_modules/.bin:/home/runner/work/node_modules/.bin:/home/runner/node_modules/.bin:/home/node_modules/.bin:/node_modules/.bin:/opt/hostedtoolcache/node/22.24.0/x64/lib/node_modules/npm/node_modules/@npmcli/run-script/lib/node-gyp-bin:/opt/hostedtoolcache/node/22.24.0/x64/bin:/snap/bin:/home/runner/.local/bin:/opt/pipx_bin:/home/runner/.cargo/bin:/home/runner/.config/composer/vendor/bin:/usr/local/.ghcup/bin:/home/runner/.dotnet/tools:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin"
	})?.PUBLIC_API_BASE ?? "" : "";
	if (typeof document === "undefined") return trimEnd(env || "https://api.tracht-digital.de");
	let meta = "";
	try {
		meta = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	state.cached = trimEnd(meta.trim() || env || "https://api.tracht-digital.de");
	return state.cached;
}
function apiUrl(path) {
	if (/^(https?:)?\/\//i.test(path)) return path;
	return `${apiBase()}${path.startsWith("/") ? "" : "/"}${path}`;
}
async function apiFetch(path, init = {}) {
	await runtimeConfig();
	const url = apiUrl(path);
	let extra = {};
	if (state.headersProvider !== null) try {
		extra = state.headersProvider(url);
	} catch {}
	const res = await fetch(url, {
		credentials: "include",
		...init,
		headers: {
			...extra,
			...init.headers
		}
	});
	if (res.status === 401 && state.onUnauthorized !== null) try {
		await state.onUnauthorized(url);
	} catch {}
	return res;
}
function sendJson(path, method, body, init = {}) {
	return apiFetch(path, {
		...init,
		method,
		headers: {
			"Content-Type": "application/json",
			...init.headers
		},
		...body === void 0 ? {} : { body: JSON.stringify(body) }
	});
}
async function errorMessageOf(res) {
	try {
		const body = await res.clone().json();
		const text = typeof body.error === "string" ? body.error : typeof body.message === "string" ? body.message : null;
		return text && text.trim() !== "" ? text : null;
	} catch {
		return null;
	}
}
var FAILURE_TEXT = {
	unreachable: "die API ist nicht erreichbar",
	adminOnly: "Nur für Administratoren."
};
function describeFailure(res, action = "Fehler", opts = {}) {
	if (res === null) return `${action}, ${FAILURE_TEXT.unreachable}.`;
	if (opts.adminOnly && (res.status === 401 || res.status === 403)) return FAILURE_TEXT.adminOnly;
	return `${action} (HTTP ${res.status}).`;
}
async function describeFailureFrom(res, action = "Fehler", opts = {}) {
	if (res !== null && !(opts.adminOnly && (res.status === 401 || res.status === 403))) {
		const text = await errorMessageOf(res);
		if (text) return `${text} (HTTP ${res.status})`;
	}
	return describeFailure(res, action, opts);
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-6NUK6EOF.js
var STR = {
	de: {
		close: "Schließen",
		hide: "Ausblenden",
		chat: "Chat",
		faq: "FAQ",
		docs: "Hilfe",
		contact: "Kontakt",
		startPrompt: "Schreib uns, wir antworten so schnell wie möglich.",
		namePh: "Name (optional)",
		emailPh: "E-Mail (optional)",
		msgPh: "Nachricht …",
		send: "Senden",
		start: "Chat starten",
		subjectPh: "Betreff (optional)",
		contactMsgPh: "Deine Nachricht …",
		contactSend: "Absenden",
		contactOk: "Danke! Wir melden uns.",
		contactErr: "Bitte Name, gültige E-Mail und eine Nachricht (min. 20 Zeichen) angeben.",
		rate: "Zu viele Anfragen. Bitte später erneut versuchen.",
		empty: "Noch keine Nachrichten."
	},
	en: {
		close: "Close",
		hide: "Hide",
		chat: "Chat",
		faq: "FAQ",
		docs: "Help",
		contact: "Contact",
		startPrompt: "Message us, we reply as soon as we can.",
		namePh: "Name (optional)",
		emailPh: "Email (optional)",
		msgPh: "Message …",
		send: "Send",
		start: "Start chat",
		subjectPh: "Subject (optional)",
		contactMsgPh: "Your message …",
		contactSend: "Submit",
		contactOk: "Thanks! We'll be in touch.",
		contactErr: "Please provide a name, a valid email and a message (min. 20 chars).",
		rate: "Too many requests. Please try again later.",
		empty: "No messages yet."
	}
};
var POLL_MS = 4e3;
function sessionKey(frontend) {
	return `tds-live-chat-session:${frontend}`;
}
function ChatPane({ api, frontend, greeting, t }) {
	const [session, setSession] = useState(null);
	const [messages, setMessages] = useState([]);
	const [draft, setDraft] = useState("");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [busy, setBusy] = useState(false);
	const endRef = useRef(null);
	const cursor = useRef(0);
	useEffect(() => {
		try {
			const raw = localStorage.getItem(sessionKey(frontend));
			if (raw) setSession(JSON.parse(raw));
		} catch {}
	}, [frontend]);
	const poll = useCallback(async () => {
		if (!session) return;
		const res = await api(`/live-chat-cta/chat/${session.id}/messages?since=${cursor.current}`, { headers: { "X-Chat-Token": session.token } });
		if (res.ok) {
			const incoming = (await res.json()).messages ?? [];
			if (incoming.length > 0) {
				cursor.current = incoming[incoming.length - 1].id;
				setMessages((m) => [...m, ...incoming]);
			}
		}
	}, [api, session]);
	useEffect(() => {
		if (!session) return;
		poll();
		const timer = setInterval(() => void poll(), POLL_MS);
		return () => clearInterval(timer);
	}, [session, poll]);
	useEffect(() => {
		endRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);
	const start = async () => {
		const body = draft.trim();
		if (!body) return;
		setBusy(true);
		const res = await api("/live-chat-cta/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name,
				email,
				frontend,
				message: body
			})
		});
		setBusy(false);
		if (res.ok) {
			const d = await res.json();
			const s = {
				id: d.id,
				token: d.token
			};
			try {
				localStorage.setItem(sessionKey(frontend), JSON.stringify(s));
			} catch {}
			setSession(s);
			setDraft("");
		}
	};
	const send = async () => {
		if (!session) return;
		const body = draft.trim();
		if (!body) return;
		setBusy(true);
		const res = await api(`/live-chat-cta/chat/${session.id}/messages`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Chat-Token": session.token
			},
			body: JSON.stringify({ body })
		});
		setBusy(false);
		if (res.ok) {
			setDraft("");
			await poll();
		}
	};
	if (!session) return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__chat",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__greeting",
				children: greeting
			}),
			/* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__hint",
				children: t.startPrompt
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: name,
				onChange: (e) => setName(e.target.value),
				placeholder: t.namePh,
				"aria-label": t.namePh,
				autoComplete: "name"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "email",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: t.emailPh,
				"aria-label": t.emailPh,
				autoComplete: "email"
			}),
			/* @__PURE__ */ jsx("textarea", {
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				placeholder: t.msgPh,
				"aria-label": t.msgPh,
				rows: 3
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: start,
				disabled: busy || !draft.trim(),
				children: t.start
			})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__chat",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "live-chat-cta__messages",
			role: "log",
			"aria-live": "polite",
			children: [
				messages.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "live-chat-cta__hint",
					children: greeting
				}) : null,
				messages.map((m) => /* @__PURE__ */ jsx("div", {
					className: `live-chat-cta__msg live-chat-cta__msg--${m.author}`,
					children: m.body
				}, m.id)),
				/* @__PURE__ */ jsx("div", { ref: endRef })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "live-chat-cta__compose",
			children: [/* @__PURE__ */ jsx("textarea", {
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				placeholder: t.msgPh,
				"aria-label": t.msgPh,
				rows: 2,
				onKeyDown: (e) => {
					if (e.key === "Enter" && !e.shiftKey) {
						e.preventDefault();
						send();
					}
				}
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: send,
				disabled: busy || !draft.trim(),
				children: t.send
			})]
		})]
	});
}
function FaqPane({ faqs }) {
	const [open, setOpen] = useState(null);
	if (faqs.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__hint",
		children: "—"
	});
	return /* @__PURE__ */ jsx("ul", {
		className: "live-chat-cta__faq",
		children: faqs.map((f) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("button", {
			type: "button",
			"aria-expanded": open === f.id,
			onClick: () => setOpen(open === f.id ? null : f.id),
			children: f.question
		}), open === f.id ? /* @__PURE__ */ jsx(Prose, {
			text: f.answer,
			className: "live-chat-cta__faq-answer"
		}) : null] }, f.id))
	});
}
function DocsPane({ docs }) {
	const [active, setActive] = useState(null);
	if (docs.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__hint",
		children: "—"
	});
	const current = docs.find((d) => d.id === active) ?? null;
	if (current) return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__doc",
		children: [
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "live-chat-cta__back",
				onClick: () => setActive(null),
				children: "← "
			}),
			/* @__PURE__ */ jsx("h4", { children: current.title }),
			/* @__PURE__ */ jsx(Prose, {
				text: current.body_markdown,
				className: "live-chat-cta__doc-body"
			})
		]
	});
	return /* @__PURE__ */ jsx("ul", {
		className: "live-chat-cta__docs",
		children: docs.map((d) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => setActive(d.id),
			children: d.title
		}) }, d.id))
	});
}
function ContactPane({ api, frontend, t }) {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [website, setWebsite] = useState("");
	const [busy, setBusy] = useState(false);
	const [status, setStatus] = useState(null);
	const [done, setDone] = useState(false);
	const submit = async () => {
		setBusy(true);
		setStatus(null);
		const res = await api("/live-chat-cta/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name,
				email,
				subject,
				message,
				frontend,
				website
			})
		});
		setBusy(false);
		if (res.ok) setDone(true);
		else if (res.status === 429) setStatus(t.rate);
		else setStatus(t.contactErr);
	};
	if (done) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__ok",
		role: "status",
		children: t.contactOk
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__contact",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: name,
				onChange: (e) => setName(e.target.value),
				placeholder: t.namePh,
				"aria-label": t.namePh,
				autoComplete: "name"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "email",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: t.emailPh,
				"aria-label": t.emailPh,
				autoComplete: "email"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: subject,
				onChange: (e) => setSubject(e.target.value),
				placeholder: t.subjectPh,
				"aria-label": t.subjectPh
			}),
			/* @__PURE__ */ jsx("textarea", {
				value: message,
				onChange: (e) => setMessage(e.target.value),
				placeholder: t.contactMsgPh,
				"aria-label": t.contactMsgPh,
				rows: 4
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: website,
				onChange: (e) => setWebsite(e.target.value),
				tabIndex: -1,
				autoComplete: "off",
				"aria-hidden": "true",
				style: {
					position: "absolute",
					left: "-9999px",
					width: 1,
					height: 1,
					opacity: 0
				}
			}),
			status ? /* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__err",
				role: "alert",
				children: status
			}) : null,
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: submit,
				disabled: busy,
				children: t.contactSend
			})
		]
	});
}
function Prose({ text, className }) {
	const paragraphs = text.split(/\n{2,}/);
	return /* @__PURE__ */ jsx("div", {
		className,
		children: paragraphs.map((p, i) => /* @__PURE__ */ jsx("p", { children: p.split("\n").map((line, j) => /* @__PURE__ */ jsxs("span", { children: [line, j < p.split("\n").length - 1 ? /* @__PURE__ */ jsx("br", {}) : null] }, j)) }, i))
	});
}
var HIDDEN_KEY = "tds-live-chat-hidden";
function LiveChatCta({ frontend, apiBase, lang = "de" }) {
	const t = STR[lang === "en" ? "en" : "de"];
	const [config, setConfig] = useState(null);
	const [hidden, setHidden] = useState(true);
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState("chat");
	const launcherRef = useRef(null);
	const launcherButtonRef = useRef(null);
	const closeRef = useRef(null);
	const tabListRef = useRef(null);
	const wasOpen = useRef(false);
	const idPrefix = useId();
	useEffect(() => {
		if (open) closeRef.current?.focus();
		else if (wasOpen.current) launcherButtonRef.current?.focus();
		wasOpen.current = open;
	}, [open]);
	const api = useCallback((path, init) => apiBase ? fetch(`${apiBase}${path}`, {
		credentials: "include",
		...init
	}) : apiFetch(path, init), [apiBase]);
	useEffect(() => {
		let alive = true;
		let dismissed = false;
		try {
			dismissed = localStorage.getItem(`${HIDDEN_KEY}:${frontend}`) === "1";
		} catch {}
		api(`/live-chat-cta/config?frontend=${encodeURIComponent(frontend)}&lang=${lang}`).then((r) => r.ok ? r.json() : null).then((d) => {
			if (!alive || !d || !d.enabled) return;
			setConfig(d);
			setHidden(dismissed);
			const first = [
				"chat",
				"faq",
				"docs",
				"contact"
			].find((k) => d.tabs[k]);
			if (first) setTab(first);
		}).catch(() => {});
		return () => {
			alive = false;
		};
	}, [
		api,
		frontend,
		lang
	]);
	useEffect(() => {
		const el = launcherRef.current;
		const root = typeof document === "undefined" ? null : document.documentElement;
		if (!root) return;
		if (!el || open || hidden || !config) {
			root.style.removeProperty("--tds-right-lane");
			return;
		}
		const publish = () => {
			root.style.setProperty("--tds-right-lane", `${Math.ceil(el.getBoundingClientRect().height)}px`);
		};
		publish();
		const ro = typeof ResizeObserver === "function" ? new ResizeObserver(publish) : null;
		ro?.observe(el);
		window.addEventListener("resize", publish);
		return () => {
			ro?.disconnect();
			window.removeEventListener("resize", publish);
			root.style.removeProperty("--tds-right-lane");
		};
	}, [
		config,
		hidden,
		open
	]);
	const hide = () => {
		setHidden(true);
		setOpen(false);
		try {
			localStorage.setItem(`${HIDDEN_KEY}:${frontend}`, "1");
		} catch {}
	};
	const onTabKey = (event, keys) => {
		const index = keys.indexOf(tab);
		let next = -1;
		if (event.key === "ArrowRight") next = (index + 1) % keys.length;
		else if (event.key === "ArrowLeft") next = (index - 1 + keys.length) % keys.length;
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = keys.length - 1;
		if (next < 0) return;
		event.preventDefault();
		const key = keys[next];
		setTab(key);
		tabListRef.current?.querySelector(`#${CSS.escape(`${idPrefix}-tab-${key}`)}`)?.focus();
	};
	if (!config || hidden) return null;
	const enabledTabs = [
		"chat",
		"faq",
		"docs",
		"contact"
	].filter((k) => config.tabs[k]);
	if (enabledTabs.length === 0) return null;
	const accent = config.cta.accent || "#050f68";
	if (!open) return /* @__PURE__ */ jsxs("div", {
		ref: launcherRef,
		className: "live-chat-cta live-chat-cta--closed",
		style: { "--lc-accent": accent },
		children: [/* @__PURE__ */ jsxs("button", {
			ref: launcherButtonRef,
			type: "button",
			className: "live-chat-cta__launcher",
			"aria-haspopup": "dialog",
			"aria-expanded": "false",
			onClick: () => setOpen(true),
			children: [/* @__PURE__ */ jsx("span", {
				className: "live-chat-cta__launcher-icon",
				"aria-hidden": "true",
				children: "💬"
			}), /* @__PURE__ */ jsx("span", {
				className: "live-chat-cta__launcher-label",
				children: config.cta.label
			})]
		}), /* @__PURE__ */ jsx("button", {
			type: "button",
			className: "live-chat-cta__hide",
			onClick: hide,
			"aria-label": t.hide,
			title: t.hide,
			children: "×"
		})]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta live-chat-cta--open",
		style: { "--lc-accent": accent },
		role: "dialog",
		"aria-label": config.cta.label,
		onKeyDown: (e) => {
			if (e.key === "Escape") {
				e.stopPropagation();
				setOpen(false);
			}
		},
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "live-chat-cta__head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "live-chat-cta__title",
					children: config.cta.label
				}), /* @__PURE__ */ jsx("button", {
					ref: closeRef,
					type: "button",
					className: "live-chat-cta__close",
					onClick: () => setOpen(false),
					"aria-label": t.close,
					title: t.close,
					children: "−"
				})]
			}),
			enabledTabs.length > 1 ? /* @__PURE__ */ jsx("div", {
				ref: tabListRef,
				className: "live-chat-cta__tabs",
				role: "tablist",
				"aria-label": config.cta.label,
				onKeyDown: (e) => onTabKey(e, enabledTabs),
				children: enabledTabs.map((k) => /* @__PURE__ */ jsx("button", {
					type: "button",
					role: "tab",
					id: `${idPrefix}-tab-${k}`,
					"aria-selected": tab === k,
					"aria-controls": `${idPrefix}-panel`,
					tabIndex: tab === k ? 0 : -1,
					className: tab === k ? "is-active" : "",
					onClick: () => setTab(k),
					children: t[k]
				}, k))
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "live-chat-cta__body",
				id: `${idPrefix}-panel`,
				role: enabledTabs.length > 1 ? "tabpanel" : void 0,
				"aria-labelledby": enabledTabs.length > 1 ? `${idPrefix}-tab-${tab}` : void 0,
				children: [
					tab === "chat" && config.tabs.chat ? /* @__PURE__ */ jsx(ChatPane, {
						api,
						frontend,
						greeting: config.cta.greeting,
						t
					}) : null,
					tab === "faq" && config.tabs.faq ? /* @__PURE__ */ jsx(FaqPane, { faqs: config.faqs }) : null,
					tab === "docs" && config.tabs.docs ? /* @__PURE__ */ jsx(DocsPane, { docs: config.docs }) : null,
					tab === "contact" && config.tabs.contact ? /* @__PURE__ */ jsx(ContactPane, {
						api,
						frontend,
						t
					}) : null
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-46TDSZHT.js
function initialsOf(name) {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "?";
	const head = (value) => Array.from(value ?? "")[0] ?? "";
	return (head(words[0]) + (words.length > 1 ? head(words[words.length - 1]) : "")).toUpperCase() || "?";
}
function hash$1(value) {
	let h = 5381;
	for (let i = 0; i < value.length; i += 1) h = (h << 5) + h + value.charCodeAt(i) | 0;
	return Math.abs(h);
}
function Avatar({ name, src, seed, size = "md", decorative = false, className }) {
	const [failed, setFailed] = useState(false);
	const label = (name ?? "").trim();
	const classes = ["tds-avatar"];
	if (size === "sm") classes.push("tds-avatar--sm");
	else if (size === "lg") classes.push("tds-avatar--lg");
	if (className) classes.push(className);
	const showImage = Boolean(src) && !failed;
	const variant = CATEGORICAL_CHIP_VARIANTS[hash$1(String(seed ?? label ?? "")) % CATEGORICAL_CHIP_VARIANTS.length];
	const a11y = decorative ? { "aria-hidden": true } : {
		role: "img",
		"aria-label": label || "Profilbild"
	};
	if (showImage) return /* @__PURE__ */ jsx("img", {
		...a11y,
		alt: decorative ? "" : label,
		src: src ?? void 0,
		className: classes.join(" "),
		onError: () => setFailed(true),
		loading: "lazy",
		decoding: "async"
	});
	return /* @__PURE__ */ jsx("span", {
		...a11y,
		className: classes.join(" "),
		"data-avatar-variant": variant,
		children: /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			children: initialsOf(label)
		})
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-BFQILDHK.js
var AD_CONSENT_KEY = "tds-ad-consent";
var AD_CONSENT_EVENT = "tds-ad-consent";
function getAdConsent() {
	if (typeof window === "undefined") return null;
	try {
		const v = window.localStorage.getItem(AD_CONSENT_KEY);
		return v === "granted" || v === "denied" ? v : null;
	} catch {
		return null;
	}
}
function setAdConsent(value) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(AD_CONSENT_KEY, value);
	} catch {}
	try {
		window.dispatchEvent(new CustomEvent(AD_CONSENT_EVENT, { detail: value }));
	} catch {}
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ASVQSFGC.js
var PRICE_MAX_AGE_MS = 864e5;
function isPriceStale(offer, now = Date.now()) {
	if (offer.priceCents === null || offer.priceCheckedAt === null) return true;
	const checked = Date.parse(offer.priceCheckedAt);
	if (Number.isNaN(checked)) return true;
	return now - checked > PRICE_MAX_AGE_MS;
}
function displayPrice(offer, now = Date.now()) {
	if (offer.kind === "own" && offer.priceCents !== null) return {
		cents: offer.priceCents,
		currency: offer.currency
	};
	if (isPriceStale(offer, now)) return null;
	return {
		cents: offer.priceCents,
		currency: offer.currency
	};
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ACLT4QON.js
var translations = {
	de: {
		nav: {
			about: "Über mich",
			services: "Leistungen",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Prozess",
			blog: "Ratgeber",
			contact: "Kontakt",
			cta: "Unverbindlich anfragen",
			pricing: "Preise"
		},
		blog: {
			label: "Ratgeber",
			headline: "Ratgeber für",
			headlineAccent: "Betriebe",
			readMore: "Weiterlesen",
			allPosts: "Alle Artikel",
			posts: [
				{
					category: "Digitalisierung",
					title: "Digitalisierung fängt nicht beim Großprojekt an.",
					excerpt: "Sie fängt bei dem einen Ablauf an, der Sie jede Woche Stunden kostet, und den außer Ihnen niemand sieht.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "Handgeschriebene Liste auf einem Klemmbrett neben einem Laptop, warmes Morgenlicht, Werkstatt im Hintergrund."
				},
				{
					category: "Webshop",
					title: "Lohnt sich ein Webshop für mein Ladengeschäft?",
					excerpt: "Nicht für jedes Sortiment. Vier Fragen, die die Antwort meist schon vorwegnehmen.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "Ladentheke von oben, Produkte, ein Notizblock und ein Smartphone mit offener Produktliste."
				},
				{
					category: "Werkzeuge",
					title: "Excel-Tabelle oder eigenes Werkzeug?",
					excerpt: "Eine Tabelle ist erstaunlich weit tragfähig. Es gibt aber drei Punkte, an denen sie zuverlässig kippt.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "Bildschirm mit einer weit gescrollten Tabelle, daneben ein Notizzettel mit Formelfragment."
				}
			]
		},
		contact: {
			label: "Kontakt",
			headline: "Kontakt",
			headlineAccent: "",
			sub: "Zwei Sätze dazu, wo es hakt, genügen. Antwort in der Regel innerhalb von 24 Stunden.",
			form: {
				name: "Name",
				namePlaceholder: "Hanna Schmidt",
				email: "E-Mail",
				emailPlaceholder: "hanna@manufaktur.de",
				company: "Unternehmen (optional)",
				companyPlaceholder: "Schmidt Manufaktur",
				message: "Nachricht",
				messagePlaceholder: "Wir pflegen unsere Preise noch in drei Listen gleichzeitig. Das kostet jede Woche einen halben Tag.",
				consent: "Ich willige in die Verarbeitung meiner Daten gemäß der",
				consentLink: "Datenschutzerklärung",
				consentSuffix: "ein.",
				submit: "Nachricht senden",
				submitting: "Wird gesendet …",
				successTitle: "Nachricht erhalten!",
				successMessage: "Danke für Ihre Nachricht. Ich melde mich in der Regel innerhalb von 24 Stunden.",
				errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es noch einmal."
			},
			info: {
				emailLabel: "E-Mail",
				phoneLabel: "Handy",
				locationLabel: "Standort",
				socialLabel: "Social",
				email: "kontakt@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · nähe Hamburg"
			}
		},
		footer: {
			slogan: "Websites, Software und Digitalisierung für Betriebe.",
			tagline: "Aus der Nähe von Hamburg.",
			nav: "Navigation",
			contactTitle: "Kontakt",
			copyright: "© 2026 Tracht Digital Solutions. Alle Rechte vorbehalten.",
			impressum: "Impressum",
			datenschutz: "Datenschutz",
			pricing: "Preise"
		},
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			message: "Mindestens 20 Zeichen, bitte.",
			consent: "Zustimmung erforderlich."
		},
		cookieNotice: {
			label: "Hinweis zu Cookies und Datenschutz",
			siteText: "Keine Tracking-Cookies: Nur technisch nötige Einstellungen wie das Farbschema bleiben lokal im Browser.",
			panelText: "Dieser Bereich verwendet ausschließlich ein technisch notwendiges Cookie für die sichere Anmeldung (Session-Cookie). Es findet kein Tracking statt.",
			privacy: "Mehr in der Datenschutzerklärung.",
			accept: "Verstanden",
			consentText: "Wir zeigen auf diesem Blog Werbung von Google AdSense. Dafür werden nur mit Ihrer Einwilligung Cookies und ähnliche Technologien zu Werbezwecken gesetzt. Ihre Wahl ist freiwillig und jederzeit änderbar.",
			consentAccept: "Akzeptieren",
			consentDecline: "Ablehnen"
		},
		consent: {
			label: "Datenschutz-Einstellungen",
			title: "Ihre Auswahl",
			intro: "Notwendige Speicherung ist immer aktiv, alles Weitere nur mit Zustimmung.",
			privacy: "Datenschutzerklärung",
			imprint: "Impressum",
			acceptAll: "Alle akzeptieren",
			necessaryOnly: "Nur notwendige",
			settings: "Einstellungen",
			save: "Auswahl speichern",
			close: "Schließen",
			manage: "Cookie-Einstellungen",
			alwaysOn: "Immer aktiv",
			categories: {
				necessary: {
					label: "Notwendig",
					description: "Speichert, was die Seite zum Betrieb braucht: Ihr Farbschema, Ihre Sprache, den Inhalt Ihres Warenkorbs und diese Auswahl selbst. Ohne diese Speicherung funktioniert die Seite nicht, deshalb ist sie nicht abwählbar (§ 25 Abs. 2 Nr. 2 TDDDG)."
				},
				functional: {
					label: "Komfort",
					description: "Merkt sich, was die Bedienung angenehmer macht, für den Betrieb aber nicht nötig ist: die zuletzt gewählte Ansicht, dass Sie die Startanimation schon gesehen haben, und im Journal, welche Themen Sie gelesen haben, um passende Artikel vorzuschlagen. Gespeichert nur in Ihrem Browser, höchstens 180 Tage."
				},
				analytics: {
					label: "Statistik",
					description: "Eigene Reichweitenmessung: welche Seiten gelesen werden, woher Besucher kommen, welche Schaltflächen sie nutzen und wo sie abbrechen. Dafür speichert Ihr Browser eine zufällige Kennung für 30 Tage. Ihre IP-Adresse wird nicht gespeichert, die Daten liegen auf unserem Server in Deutschland und gehen an niemanden weiter."
				},
				marketing: {
					label: "Werbung",
					description: "Erlaubt Werbeanzeigen und die dafür nötigen Cookies unserer Werbepartner. Ohne Ihre Einwilligung wird kein Werbeskript geladen."
				}
			},
			placeholder: {
				title: "Externer Inhalt",
				body: "Dieser Inhalt wird von {provider} geladen. Dabei werden Ihre IP-Adresse und Angaben zu Ihrem Gerät an {provider} übertragen.",
				load: "Inhalt laden",
				settings: "Dauerhaft entscheiden"
			}
		},
		season: {
			greeting: {
				christmas: "Frohe Weihnachten und erholsame Feiertage",
				newyear: "Einen guten Start ins neue Jahr",
				easter: "Frohe Ostern",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Frohe Weihnachten! Ein kleiner Tipp: Tippen Sie auf der Seite „schnee“.",
				newyear: "Einen guten Start ins neue Jahr! Ein kleiner Tipp: Tippen Sie auf der Seite „prost“.",
				easter: "Frohe Ostern! Ein kleiner Tipp: Tippen Sie auf der Seite „hase“.",
				halloween: "Happy Halloween! Ein kleiner Tipp: Tippen Sie auf der Seite „buh“."
			},
			/** Beside the logo: "[Logo] wünscht Ihnen …". */
			wish: {
				christmas: "wünscht Ihnen frohe Weihnachten",
				newyear: "wünscht Ihnen einen guten Rutsch",
				easter: "wünscht Ihnen frohe Ostern",
				halloween: "wünscht Ihnen ein schaurig-schönes Halloween"
			},
			/** A hidden figure's accessible name (`mountSeasonFinds`); nothing visible. */
			find: "Versteckte Figur"
		},
		a11y: { skipToContent: "Zum Inhalt springen" },
		toast: { dismiss: "Schließen" }
	},
	en: {
		nav: {
			about: "About",
			services: "Services",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Process",
			blog: "Ratgeber",
			contact: "Contact",
			cta: "Get in touch",
			pricing: "Pricing"
		},
		blog: {
			label: "Guides",
			headline: "Guides for",
			headlineAccent: "businesses",
			readMore: "Read more",
			allPosts: "All articles",
			posts: [
				{
					category: "Digitalization",
					title: "Digitalization doesn't start with a big project.",
					excerpt: "It starts with the one routine that costs you hours every week, the one nobody but you can see.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "A handwritten list on a clipboard beside a laptop, warm morning light, workshop in the background."
				},
				{
					category: "Online shop",
					title: "Is an online shop worth it for my local business?",
					excerpt: "Not for every range of products. Four questions that usually answer it for you.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "A shop counter from above, products, a notepad and a phone showing an open product list."
				},
				{
					category: "Tools",
					title: "Spreadsheet or a tool of your own?",
					excerpt: "A spreadsheet carries you surprisingly far. There are three points, though, where it reliably tips over.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "A screen showing a spreadsheet scrolled far down, next to a sticky note with a fragment of a formula."
				}
			]
		},
		contact: {
			label: "Contact",
			headline: "Contact",
			headlineAccent: "",
			sub: "Two sentences on where things are stuck are enough. Replies usually within 24 hours.",
			form: {
				name: "Name",
				namePlaceholder: "Alex Marlow",
				email: "Email",
				emailPlaceholder: "alex@marlow.studio",
				company: "Company (optional)",
				companyPlaceholder: "Marlow Studios",
				message: "Message",
				messagePlaceholder: "We still keep our prices in three separate lists. It costs us half a day every week.",
				consent: "I consent to the processing of my data in accordance with the",
				consentLink: "Privacy Policy",
				consentSuffix: ".",
				submit: "Send message",
				submitting: "Sending …",
				successTitle: "Message received!",
				successMessage: "Thank you for your message. I'll get back to you within 24 hours.",
				errorMessage: "Something went wrong. Please try again."
			},
			info: {
				emailLabel: "Email",
				phoneLabel: "Mobile",
				locationLabel: "Location",
				socialLabel: "Social",
				email: "contact@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · near Hamburg"
			}
		},
		footer: {
			slogan: "Websites, software and digitalization for businesses.",
			tagline: "From near Hamburg.",
			nav: "Navigation",
			contactTitle: "Contact",
			copyright: "© 2026 Tracht Digital Solutions. All rights reserved.",
			impressum: "Legal Notice",
			datenschutz: "Privacy Policy",
			pricing: "Pricing"
		},
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			message: "At least 20 characters, please.",
			consent: "Consent required."
		},
		cookieNotice: {
			label: "Cookie and privacy notice",
			siteText: "No tracking cookies: only necessary preferences such as your colour scheme stay local in your browser.",
			panelText: "This area only uses one technically necessary cookie for secure sign-in (session cookie). No tracking takes place.",
			privacy: "More in the privacy policy.",
			accept: "Got it",
			consentText: "This blog shows advertising from Google AdSense. Cookies and similar technologies are set for advertising only with your consent. Your choice is free and can be changed at any time.",
			consentAccept: "Accept",
			consentDecline: "Decline"
		},
		consent: {
			label: "Privacy settings",
			title: "Your choice",
			intro: "Necessary storage is always on; anything else only with consent.",
			privacy: "Privacy policy",
			imprint: "Legal notice",
			acceptAll: "Accept all",
			necessaryOnly: "Necessary only",
			settings: "Settings",
			save: "Save choice",
			close: "Close",
			manage: "Cookie settings",
			alwaysOn: "Always on",
			categories: {
				necessary: {
					label: "Necessary",
					description: "Stores what the site needs to operate: your colour scheme, your language, the contents of your basket and this choice itself. The site does not work without it, which is why it cannot be switched off (sec. 25(2) no. 2 TDDDG)."
				},
				functional: {
					label: "Convenience",
					description: "Remembers what makes the site nicer to use but is not required to operate it: the view you last picked, that you have already seen the opening animation, and in the journal which topics you read, so it can suggest matching articles. Stored only in your browser, for at most 180 days."
				},
				analytics: {
					label: "Statistics",
					description: "Our own audience measurement: which pages get read, where visitors come from, which buttons they use and where they drop off. Your browser stores a random identifier for 30 days. Your IP address is not stored; the data stays on our server in Germany and is shared with no one."
				},
				marketing: {
					label: "Advertising",
					description: "Allows advertisements and the cookies our advertising partners need for them. Without your consent no advertising script is loaded."
				}
			},
			placeholder: {
				title: "External content",
				body: "This content is loaded from {provider}. Doing so transmits your IP address and details about your device to {provider}.",
				load: "Load content",
				settings: "Decide permanently"
			}
		},
		season: {
			greeting: {
				christmas: "Merry Christmas and happy holidays",
				newyear: "A happy start to the new year",
				easter: "Happy Easter",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Merry Christmas! A small tip: type “snow” anywhere on the page.",
				newyear: "A happy new year! A small tip: type “cheers” anywhere on the page.",
				easter: "Happy Easter! A small tip: type “bunny” anywhere on the page.",
				halloween: "Happy Halloween! A small tip: type “boo” anywhere on the page."
			},
			/** Beside the logo: "[Logo] wishes you …". */
			wish: {
				christmas: "wishes you a merry Christmas",
				newyear: "wishes you a happy new year",
				easter: "wishes you a happy Easter",
				halloween: "wishes you a spooky Halloween"
			},
			find: "Hidden figure"
		},
		a11y: { skipToContent: "Skip to content" },
		toast: { dismiss: "Dismiss" }
	}
};
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-SPND4ICT.js
function useCoarsePointer() {
	const [coarse, setCoarse] = useState(false);
	useEffect(() => {
		if (typeof window.matchMedia !== "function") return;
		const query = window.matchMedia("(pointer: coarse)");
		setCoarse(query.matches);
		const onChange = (event) => setCoarse(event.matches);
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, []);
	return coarse;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-J7OBMTKV.js
var BOUNCE_KEYFRAMES = [
	{ translate: "0px 0px" },
	{
		translate: "-7px 0px",
		offset: .16
	},
	{
		translate: "6px 0px",
		offset: .36
	},
	{
		translate: "-4px 0px",
		offset: .56
	},
	{
		translate: "2px 0px",
		offset: .76
	},
	{ translate: "0px 0px" }
];
var BOUNCE_OPTIONS = {
	duration: 420,
	easing: "ease-out",
	composite: "add"
};
// node_modules/@tracht-digital-labs/tds-shared/dist/components/index.js
function useCollapse(wanted) {
	const [collapse, setCollapse] = useState(null);
	useEffect(() => {
		if (!wanted || collapse) return;
		let live = true;
		import("./react_BILCXohx.mjs").then((n) => n.t).then((loaded) => {
			if (live) setCollapse(() => loaded.Collapse);
		});
		return () => {
			live = false;
		};
	}, [wanted, collapse]);
	return collapse;
}
function FormAlert({ message }) {
	const Collapse = useCollapse(Boolean(message));
	const alert = message ? /* @__PURE__ */ jsxs("p", {
		className: "form-alert",
		role: "alert",
		"aria-live": "assertive",
		children: [/* @__PURE__ */ jsx("svg", {
			className: "form-alert__icon",
			"aria-hidden": "true",
			viewBox: "0 0 20 20",
			fill: "currentColor",
			children: /* @__PURE__ */ jsx("path", {
				fillRule: "evenodd",
				d: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 4a.9.9 0 01.9.9v4.4a.9.9 0 01-1.8 0V6.9A.9.9 0 0110 6zm0 8.4a1.1 1.1 0 100-2.2 1.1 1.1 0 000 2.2z",
				clipRule: "evenodd"
			})
		}), /* @__PURE__ */ jsx("span", { children: message })]
	}) : null;
	if (!Collapse) return alert;
	return /* @__PURE__ */ jsx(Collapse, {
		open: Boolean(message),
		children: alert
	});
}
var tabId = (prefix, id) => `${prefix}-tab-${id}`;
var tabPanelId = (prefix, id) => `${prefix}-panel-${id}`;
function Tabs({ tabs, value, onChange, label, idPrefix, className, decorate }) {
	const list = useRef(null);
	const onKeyDown = (event) => {
		const index = tabs.findIndex(([id2]) => id2 === value);
		let next = -1;
		if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
		else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = tabs.length - 1;
		if (next < 0) return;
		event.preventDefault();
		const id = tabs[next][0];
		onChange(id);
		list.current?.querySelector(`#${CSS.escape(tabId(idPrefix, id))}`)?.focus();
	};
	return /* @__PURE__ */ jsx("div", {
		ref: list,
		className: `tds-toolbar${className ? ` ${className}` : ""}`,
		role: "tablist",
		"aria-label": label,
		onKeyDown,
		children: tabs.map(([id, text]) => {
			const active = id === value;
			return /* @__PURE__ */ jsxs("button", {
				type: "button",
				role: "tab",
				id: tabId(idPrefix, id),
				"aria-selected": active,
				"aria-controls": tabPanelId(idPrefix, id),
				tabIndex: active ? 0 : -1,
				className: active ? "chip tds-tab chip-active" : "chip tds-tab",
				onClick: () => onChange(id),
				children: [text, decorate ? decorate(id, active) : null]
			}, id);
		})
	});
}
function TabPanel({ idPrefix, id, active, unmount = false, className, children }) {
	return /* @__PURE__ */ jsx("div", {
		role: "tabpanel",
		id: tabPanelId(idPrefix, id),
		"aria-labelledby": tabId(idPrefix, id),
		hidden: !active,
		tabIndex: 0,
		className,
		children: unmount && !active ? null : children
	});
}
function Segmented({ value, options, onChange, label, className, disabled }) {
	return /* @__PURE__ */ jsx("div", {
		className: `flex flex-wrap gap-2${className ? ` ${className}` : ""}`,
		role: "group",
		"aria-label": label,
		children: options.map(([v, text]) => /* @__PURE__ */ jsx("button", {
			type: "button",
			className: value === v ? "chip chip-active" : "chip",
			"aria-pressed": value === v,
			disabled,
			onClick: () => onChange(v),
			children: text
		}, String(v)))
	});
}
function StatusChip({ status, map, className }) {
	const entry = map[status];
	const variant = resolveChipVariant(entry?.tone ?? "neutral");
	return /* @__PURE__ */ jsx("span", {
		className: `chip ${variant}${className ? ` ${className}` : ""}`,
		children: entry?.label ?? status
	});
}
function Skeleton({ width = "100%", height = "1em", radius, circle = false, className, style }) {
	const classes = ["tds-skeleton"];
	if (circle) classes.push("tds-skeleton--circle");
	if (className) classes.push(className);
	const merged = {
		width,
		height,
		...style
	};
	if (radius != null) merged.borderRadius = radius;
	return /* @__PURE__ */ jsx("span", {
		className: classes.join(" "),
		style: merged,
		"aria-hidden": "true"
	});
}
var NOTIFICATION_EVENT = "tds:notification";
function useSummary(endpoint, refreshOnModule) {
	const [data, setData] = useState(null);
	const [failed, setFailed] = useState(false);
	const [alive] = useState(() => ({ current: true }));
	const reload = useCallback(async () => {
		try {
			const res = await apiFetch(endpoint);
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const body = await res.json();
			if (!alive.current) return;
			setData(body);
			setFailed(false);
		} catch {
			if (alive.current) setFailed(true);
		}
	}, [endpoint, alive]);
	useEffect(() => {
		alive.current = true;
		reload();
		return () => {
			alive.current = false;
		};
	}, [reload, alive]);
	useEffect(() => {
		if (!refreshOnModule) return;
		const onNotification = (event) => {
			if (event.detail?.module === refreshOnModule) reload();
		};
		window.addEventListener(NOTIFICATION_EVENT, onNotification);
		return () => window.removeEventListener(NOTIFICATION_EVENT, onNotification);
	}, [refreshOnModule, reload]);
	return {
		data,
		failed,
		reload
	};
}
var countOf = (data) => {
	const n = Number(data?.count ?? 0);
	return Number.isFinite(n) ? n : "—";
};
function SummaryMetric({ endpoint, value, caption, children, refreshOnModule }) {
	const { data, failed } = useSummary(endpoint, refreshOnModule);
	if (data === null && failed) return /* @__PURE__ */ jsx("p", {
		className: "tds-widget__metric",
		children: "—"
	});
	if (data === null) return /* @__PURE__ */ jsx("p", {
		className: "tds-widget__metric",
		"aria-busy": "true",
		children: /* @__PURE__ */ jsx(Skeleton, {
			width: "3ch",
			height: "1.75rem"
		})
	});
	const metric = /* @__PURE__ */ jsx("p", {
		className: "tds-widget__metric",
		children: value ? value(data) : countOf(data)
	});
	if (!caption && !children) return metric;
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			metric,
			caption ? /* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: caption(data)
			}) : null,
			children ? children(data) : null
		]
	});
}
function Spinner({ size = "md", tone = "current", label = "Wird geladen", className }) {
	const classes = ["tds-spinner"];
	if (size === "sm") classes.push("tds-spinner--sm");
	else if (size === "lg") classes.push("tds-spinner--lg");
	if (tone === "primary") classes.push("tds-spinner--primary");
	if (className) classes.push(className);
	return /* @__PURE__ */ jsx("span", {
		className: classes.join(" "),
		role: "status",
		"aria-label": label
	});
}
function ConfirmDialog({ open, title, message, confirmLabel = "Löschen", cancelLabel = "Abbrechen", destructive = true, busy = false, onConfirm, onCancel }) {
	const ref = useRef(null);
	const confirmRef = useRef(null);
	const cancelRef = useRef(null);
	const titleId = useId();
	const descId = useId();
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (open && !el.open) {
			if (typeof el.showModal === "function") el.showModal();
			else el.setAttribute("open", "");
			(destructive ? cancelRef.current : confirmRef.current)?.focus();
		} else if (!open && el.open) {
			if (typeof el.close === "function") el.close();
			else el.removeAttribute("open");
		}
	}, [open, destructive]);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const onNativeCancel = (e) => {
			e.preventDefault();
			if (!busy) onCancel();
		};
		el.addEventListener("cancel", onNativeCancel);
		return () => el.removeEventListener("cancel", onNativeCancel);
	}, [busy, onCancel]);
	if (!open) return null;
	return /* @__PURE__ */ jsx("dialog", {
		ref,
		className: "tds-modal",
		"aria-labelledby": titleId,
		"aria-describedby": message ? descId : void 0,
		onClick: (e) => {
			if (e.target === e.currentTarget && !busy) onCancel();
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "tds-modal__panel",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "tds-modal__title",
					id: titleId,
					children: title
				}),
				message ? /* @__PURE__ */ jsx("p", {
					className: "marginalia",
					id: descId,
					children: message
				}) : null,
				/* @__PURE__ */ jsxs("div", {
					className: "tds-modal__actions",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost",
						onClick: onCancel,
						disabled: busy,
						ref: cancelRef,
						children: cancelLabel
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						className: `btn ${destructive ? "btn-danger" : "btn-primary"}`,
						onClick: onConfirm,
						disabled: busy,
						ref: confirmRef,
						children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : confirmLabel
					})]
				})
			]
		})
	});
}
var DEFAULT_STORAGE_KEY = "tds-cookie-notice";
var DEFAULT_PRIVACY_URL = "https://tracht-digital.de/legal/datenschutz";
function CookieNotice({ lang = "de", variant = "site", consent = false, privacyUrl = DEFAULT_PRIVACY_URL, storageKey = DEFAULT_STORAGE_KEY } = {}) {
	const [visible, setVisible] = useState(false);
	const ref = useRef(null);
	useEffect(() => {
		try {
			if (consent) {
				if (getAdConsent() !== null) return;
			} else if (localStorage.getItem(storageKey) === "1") return;
		} catch {}
		setVisible(true);
	}, [consent, storageKey]);
	useEffect(() => {
		const el = ref.current;
		if (!visible || !el || typeof window === "undefined") return;
		const root = document.documentElement;
		const publish = () => {
			root.style.setProperty("--tds-bottom-lane", `${Math.ceil(el.getBoundingClientRect().height)}px`);
		};
		publish();
		const ro = typeof ResizeObserver === "function" ? new ResizeObserver(publish) : null;
		ro?.observe(el);
		window.addEventListener("resize", publish);
		return () => {
			ro?.disconnect();
			window.removeEventListener("resize", publish);
			root.style.removeProperty("--tds-bottom-lane");
		};
	}, [visible]);
	if (!visible) return null;
	const t = translations[lang].cookieNotice;
	const dismiss = () => {
		setVisible(false);
		try {
			localStorage.setItem(storageKey, "1");
		} catch {}
	};
	const decide = (value) => {
		setVisible(false);
		setAdConsent(value);
	};
	return /* @__PURE__ */ jsxs("aside", {
		ref,
		className: "cookie-notice",
		role: "region",
		"aria-label": t.label,
		children: [/* @__PURE__ */ jsxs("p", {
			className: "cookie-notice-text",
			children: [
				consent ? t.consentText : variant === "panel" ? t.panelText : t.siteText,
				" ",
				/* @__PURE__ */ jsx("a", {
					className: "cookie-notice-link",
					href: privacyUrl,
					children: t.privacy
				})
			]
		}), consent ? /* @__PURE__ */ jsxs("div", {
			className: "cookie-notice-actions",
			children: [/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "cookie-notice-btn cookie-notice-btn--ghost",
				onClick: () => decide("denied"),
				children: t.consentDecline
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "cookie-notice-btn",
				onClick: () => decide("granted"),
				children: t.consentAccept
			})]
		}) : /* @__PURE__ */ jsx("button", {
			type: "button",
			className: "cookie-notice-btn",
			onClick: dismiss,
			children: t.accept
		})]
	});
}
var ICONS = {
	success: "M16.7 5.8a.9.9 0 010 1.3l-7.2 7.2a.9.9 0 01-1.3 0L4.3 10.4a.9.9 0 111.3-1.3l3.2 3.2 6.6-6.5a.9.9 0 011.3 0z",
	danger: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 4a.9.9 0 01.9.9v4.4a.9.9 0 01-1.8 0V6.9A.9.9 0 0110 6zm0 8.4a1.1 1.1 0 100-2.2 1.1 1.1 0 000 2.2z",
	warning: "M9.1 3.1a1 1 0 011.8 0l7 12.4a1 1 0 01-.9 1.5H3a1 1 0 01-.9-1.5l7-12.4zM10 7a.9.9 0 00-.9.9v3.4a.9.9 0 001.8 0V7.9A.9.9 0 0010 7zm0 7.6a1.05 1.05 0 100-2.1 1.05 1.05 0 000 2.1z",
	info: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 3.4a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zm0 3.7a.9.9 0 01.9.9v4a.9.9 0 01-1.8 0v-4a.9.9 0 01.9-.9z"
};
function ToastContent({ item, dismissLabel, onDismiss }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("svg", {
			className: "tds-toast__icon",
			"aria-hidden": "true",
			viewBox: "0 0 20 20",
			fill: "currentColor",
			children: /* @__PURE__ */ jsx("path", {
				fillRule: "evenodd",
				clipRule: "evenodd",
				d: ICONS[item.variant]
			})
		}),
		/* @__PURE__ */ jsxs("span", {
			className: "tds-toast__message",
			children: [item.href ? /* @__PURE__ */ jsx("a", {
				className: "tds-toast__link",
				href: item.href,
				children: item.message
			}) : item.message, item.count > 1 ? /* @__PURE__ */ jsxs("span", {
				className: "tds-toast__count",
				children: ["×", item.count]
			}) : null]
		}),
		/* @__PURE__ */ jsx("button", {
			type: "button",
			className: "tds-toast__dismiss",
			"aria-label": dismissLabel,
			title: dismissLabel,
			onClick: () => onDismiss(item.id),
			children: /* @__PURE__ */ jsx("svg", {
				"aria-hidden": "true",
				viewBox: "0 0 20 20",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				children: /* @__PURE__ */ jsx("path", {
					d: "M5 5l10 10M15 5L5 15",
					strokeLinecap: "round"
				})
			})
		})
	] });
}
function useToastMotion() {
	const [mod, setMod] = useState(null);
	useEffect(() => {
		let live = true;
		import("./toastMotion-CMMB4HEJ_P4K_UPlm.mjs").then((loaded) => {
			if (live) setMod(loaded);
		});
		return () => {
			live = false;
		};
	}, []);
	return mod;
}
var isUrgent = (variant) => variant === "danger";
var safeHref = (href) => typeof href === "string" && /^\/(?!\/)/.test(href) ? href : null;
var nextId = 1;
function ToastHost({ lang = "de" } = {}) {
	const [items, setItems] = useState([]);
	const [paused, setPaused] = useState(false);
	const [duplicate, setDuplicate] = useState(false);
	const timers = useRef(/* @__PURE__ */ new Map());
	const coarse = useCoarsePointer();
	const motion = useToastMotion();
	const dismiss = useCallback((id) => {
		const timer = timers.current.get(id);
		if (timer?.handle !== void 0 && timer.handle !== null) clearTimeout(timer.handle);
		timers.current.delete(id);
		setItems((prev) => prev.filter((item) => item.id !== id));
	}, []);
	const push = useCallback((detail) => {
		const variant = resolveToastVariant(detail.variant);
		const message = String(detail.message ?? "");
		if (message === "") return;
		const dedupe = detail.key ?? `${variant}:${message}`;
		const duration = detail.duration ?? TOAST_DURATIONS[variant] ?? TOAST_DURATIONS.info;
		const href = safeHref(detail.href) ?? void 0;
		setItems((prev) => {
			const existing = prev.find((item2) => item2.dedupe === dedupe);
			if (existing) return prev.map((item2) => item2.id === existing.id ? {
				...item2,
				count: item2.count + 1,
				message,
				href
			} : item2);
			const item = {
				variant,
				message,
				dedupe,
				duration,
				href,
				id: nextId++,
				count: 1
			};
			const sameRegion = prev.filter((other) => isUrgent(other.variant) === isUrgent(variant));
			if (sameRegion.length >= 3) {
				const oldest = sameRegion[0];
				return [...prev.filter((other) => other.id !== oldest?.id), item];
			}
			return [...prev, item];
		});
	}, []);
	useEffect(() => {
		const w = window;
		if (w.__tdsToastHostMounted) {
			setDuplicate(true);
			console.warn("[tds] A second ToastHost was mounted — only the first renders toasts.");
			return;
		}
		w.__tdsToastHostMounted = true;
		const onToast = (event) => {
			const detail = event.detail;
			if (detail && typeof detail.message === "string") push(detail);
		};
		window.addEventListener(TOAST_EVENT, onToast);
		w.__tdsToastReady = true;
		const queued = w.__tdsToastQueue ?? [];
		w.__tdsToastQueue = [];
		for (const detail of queued) push(detail);
		return () => {
			window.removeEventListener(TOAST_EVENT, onToast);
			w.__tdsToastReady = false;
			w.__tdsToastHostMounted = false;
		};
	}, [push]);
	useEffect(() => {
		const handles = timers.current;
		for (const item of items) {
			if (item.duration <= 0) continue;
			const existing = handles.get(item.id);
			if (!existing || existing.count !== item.count) {
				if (existing?.handle !== void 0 && existing?.handle !== null) clearTimeout(existing.handle);
				handles.set(item.id, {
					handle: null,
					startedAt: 0,
					remaining: item.duration,
					count: item.count
				});
			}
		}
		for (const [id, timer] of [...handles]) {
			if (items.some((item) => item.id === id)) continue;
			if (timer.handle !== null) clearTimeout(timer.handle);
			handles.delete(id);
		}
		for (const [id, timer] of handles) if (paused) {
			if (timer.handle === null) continue;
			clearTimeout(timer.handle);
			timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
			timer.handle = null;
		} else if (timer.handle === null) {
			timer.startedAt = Date.now();
			timer.handle = setTimeout(() => {
				handles.delete(id);
				setItems((prev) => prev.filter((other) => other.id !== id));
			}, timer.remaining);
		}
	}, [items, paused]);
	useEffect(() => {
		const handles = timers.current;
		return () => {
			for (const timer of handles.values()) if (timer.handle !== null) clearTimeout(timer.handle);
			handles.clear();
		};
	}, []);
	if (duplicate) return null;
	const t = translations[lang].toast;
	const urgent = items.filter((item) => isUrgent(item.variant));
	const polite = items.filter((item) => !isUrgent(item.variant));
	const toastClass = (item) => `tds-toast tds-toast--${item.variant}`;
	const content = (item) => /* @__PURE__ */ jsx(ToastContent, {
		item,
		dismissLabel: t.dismiss,
		onDismiss: dismiss
	});
	const region = (list) => motion ? /* @__PURE__ */ jsx(motion.AnimatedToasts, {
		items: list,
		swipeable: coarse,
		className: toastClass,
		render: content,
		onDismiss: dismiss,
		onHold: setPaused
	}) : list.map((item) => /* @__PURE__ */ jsx("div", {
		className: toastClass(item),
		children: content(item)
	}, item.id));
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-toast-host",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		onFocus: () => setPaused(true),
		onBlur: () => setPaused(false),
		children: [/* @__PURE__ */ jsx("div", {
			className: "tds-toast-region",
			role: "alert",
			"aria-live": "assertive",
			"aria-relevant": "additions",
			children: region(urgent)
		}), /* @__PURE__ */ jsx("div", {
			className: "tds-toast-region",
			role: "status",
			"aria-live": "polite",
			"aria-relevant": "additions",
			children: region(polite)
		})]
	});
}
function SkeletonText({ lines = 3, lastLineWidth = "60%", className }) {
	const classes = ["tds-skeleton-text"];
	if (className) classes.push(className);
	return /* @__PURE__ */ jsx("span", {
		className: classes.join(" "),
		"aria-hidden": "true",
		children: Array.from({ length: lines }).map((_, i) => /* @__PURE__ */ jsx(Skeleton, {
			height: "0.8em",
			width: i === lines - 1 ? lastLineWidth : "100%"
		}, i))
	});
}
var TX = {
	de: {
		label: "Anzeige",
		checkPrice: "Preis beim Anbieter prüfen",
		at: "bei",
		asOf: "Stand",
		toOffer: "Zum Angebot",
		toProduct: "Ansehen",
		details: "Details ansehen",
		requestQuote: "Angebot anfordern",
		inclVat: "inkl. 19 % MwSt.",
		exclVat: "zzgl. 19 % MwSt.",
		from: "ab",
		outOfStock: "Derzeit nicht verfügbar",
		amazonNote: "Preis und Verfügbarkeit können sich geändert haben. Maßgeblich ist der Preis, der zum Kaufzeitpunkt auf der Anbieterseite steht."
	},
	en: {
		label: "Advertisement",
		checkPrice: "Check price at the merchant",
		at: "at",
		asOf: "as of",
		toOffer: "View offer",
		toProduct: "View",
		details: "View details",
		requestQuote: "Request a quote",
		inclVat: "incl. 19% VAT",
		exclVat: "plus 19% VAT",
		from: "from",
		outOfStock: "Currently unavailable",
		amazonNote: "Price and availability may have changed. The price shown on the merchant's page at the time of purchase applies."
	}
};
function formatChecked(iso, lang) {
	const t = Date.parse(iso);
	if (Number.isNaN(t)) return "";
	return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(new Date(t));
}
function primaryOffer(offers) {
	if (offers.length === 0) return null;
	return [...offers].sort((a, b) => {
		if (a.kind !== b.kind) return a.kind === "own" ? -1 : 1;
		return a.position - b.position;
	})[0] ?? null;
}
function OfferRow({ offer, product, lang, now, onOfferClick, quoteHref }) {
	const tx = TX[lang];
	const price = displayPrice(offer, now);
	const affiliate = offer.kind === "affiliate";
	const netCents = offer.netCents ?? (price ? Math.round(price.cents / 1.19) : 0);
	const switchable = Boolean(quoteHref && !affiliate && price);
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-product-offer",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "tds-product-offer__info",
			children: [
				/* @__PURE__ */ jsxs("span", {
					className: "tds-product-offer__merchant",
					children: [
						tx.at,
						" ",
						offer.merchant
					]
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "tds-product-price",
					children: [price && !affiliate ? /* @__PURE__ */ jsxs("span", {
						className: "tds-product-price__from",
						children: [tx.from, " "]
					}) : null, price ? switchable ? /* @__PURE__ */ jsx("span", {
						"data-price-amount": true,
						"data-price-gross": formatPrice(price.cents, price.currency, lang),
						"data-price-net": formatPrice(netCents, price.currency, lang),
						children: formatPrice(price.cents, price.currency, lang)
					}) : formatPrice(price.cents, price.currency, lang) : tx.checkPrice]
				}),
				switchable ? /* @__PURE__ */ jsx("span", {
					className: "tds-product-offer__asof",
					"data-price-note": true,
					"data-price-gross": tx.inclVat,
					"data-price-net": tx.exclVat,
					children: tx.inclVat
				}) : null,
				price && offer.priceCheckedAt ? /* @__PURE__ */ jsxs("span", {
					className: "tds-product-offer__asof",
					children: [
						tx.asOf,
						" ",
						formatChecked(offer.priceCheckedAt, lang)
					]
				}) : null,
				offer.availability === "out_of_stock" ? /* @__PURE__ */ jsx("span", {
					className: "tds-product-offer__stock",
					children: tx.outOfStock
				}) : null
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "tds-product-offer__actions",
			children: affiliate ? /* @__PURE__ */ jsx("a", {
				className: "btn btn-primary tds-product-offer__cta",
				href: offer.url,
				rel: "sponsored nofollow noopener",
				target: "_blank",
				onClick: () => onOfferClick?.(offer, product),
				children: tx.toOffer
			}) : quoteHref ? /* @__PURE__ */ jsx("a", {
				className: "btn btn-primary tds-product-offer__cta",
				href: quoteHref(product),
				rel: "nofollow",
				"data-quote-request": product.slug,
				onClick: () => onOfferClick?.(offer, product),
				children: tx.requestQuote
			}) : /* @__PURE__ */ jsx("a", {
				className: "btn btn-primary tds-product-offer__cta",
				href: product.url,
				children: tx.details
			})
		})]
	});
}
function ProductCard({ image, product, variant = "card", lang = "de", affiliateLabel, now = Date.now(), onOfferClick, quoteHref, className, style }) {
	const tx = TX[lang];
	const offers = product.offers ?? [];
	const hasAffiliate = offers.some((o) => o.kind === "affiliate");
	const hasAmazon = offers.some((o) => o.network === "amazon");
	const label = affiliateLabel?.trim() || tx.label;
	const primary = primaryOffer(offers);
	const classes = [
		"tds-product-card",
		`tds-product-card--${variant}`,
		className
	].filter(Boolean).join(" ");
	if (variant === "inline") return /* @__PURE__ */ jsxs("div", {
		className: classes,
		style,
		children: [
			hasAffiliate ? /* @__PURE__ */ jsx("span", {
				className: "tds-product-badge",
				children: label
			}) : null,
			/* @__PURE__ */ jsx("a", {
				className: "tds-product-card__title",
				href: product.url,
				children: product.title
			}),
			primary ? /* @__PURE__ */ jsx(OfferRow, {
				offer: primary,
				product,
				lang,
				now,
				onOfferClick,
				quoteHref
			}) : null
		]
	});
	return /* @__PURE__ */ jsxs("article", {
		className: classes,
		style,
		children: [
			hasAffiliate ? /* @__PURE__ */ jsx("span", {
				className: "tds-product-badge",
				children: label
			}) : null,
			product.imageUrl ? /* @__PURE__ */ jsx("a", {
				className: "tds-product-card__media",
				href: product.url,
				children: /* @__PURE__ */ jsx("img", {
					src: product.imageUrl,
					alt: image?.alt ?? product.title,
					loading: "lazy",
					decoding: "async",
					...image
				})
			}) : variant === "card" ? /* @__PURE__ */ jsx("a", {
				className: "tds-product-card__media",
				href: product.url,
				tabIndex: -1,
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsx("span", {
					className: "tds-product-card__placeholder",
					style: { backgroundImage: `url("${tdsPlaceholder({
						seed: product.slug,
						monogram: product.title.charAt(0)
					})}")` }
				})
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "tds-product-card__body",
				children: [/* @__PURE__ */ jsx("a", {
					className: "tds-product-card__title",
					href: product.url,
					children: product.title
				}), /* @__PURE__ */ jsx("p", {
					className: "tds-product-card__teaser",
					children: product.teaser
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-product-card__buy",
				children: [hasAmazon ? /* @__PURE__ */ jsx("p", {
					className: "tds-affiliate-note",
					children: tx.amazonNote
				}) : null, variant === "list" ? offers.map((offer) => /* @__PURE__ */ jsx(OfferRow, {
					offer,
					product,
					lang,
					now,
					onOfferClick,
					quoteHref
				}, offer.id)) : primary ? /* @__PURE__ */ jsx(OfferRow, {
					offer: primary,
					product,
					lang,
					now,
					onOfferClick,
					quoteHref
				}) : /* @__PURE__ */ jsx("a", {
					className: "btn btn-ghost",
					href: product.url,
					children: tx.toProduct
				})]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-QA2JLIZJ.js
var CONSENT_KEY = "tds-consent";
var CONSENT_EVENT = "tds:consent-change";
// node_modules/@tracht-digital-labs/tds-shared/dist/astro/index.js
var themeBootstrapScript = `(function () {
  /* The cross-site preference cookie (tds-shared/prefs), parsed once and
     published as window.__tdsPrefs for the other pre-paint scripts of a site
     (reader zoom, sidebar state) \u2014 so none of them re-implements the parse. */
  var prefs = {};
  try {
    var m = document.cookie.match(/(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)/);
    if (m) prefs = JSON.parse(decodeURIComponent(m[1])) || {};
  } catch (e) { prefs = {}; }
  window.__tdsPrefs = prefs;
  function apply(root) {
    try {
      var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
      if (saved === "light" || saved === "dark") {
        root.setAttribute("${THEME_ATTRIBUTE}", saved);
        return;
      }
    } catch (e) { /* storage disabled \u2014 fall through to the cookie / OS */ }
    if (prefs.theme === "light" || prefs.theme === "dark") {
      root.setAttribute("${THEME_ATTRIBUTE}", prefs.theme);
      return;
    }
    var dark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("${THEME_ATTRIBUTE}", dark ? "dark" : "light");
  }
  apply(document.documentElement);
  document.addEventListener("astro:before-swap", function (event) {
    apply(event.newDocument.documentElement);
  });
})();`;
var errorBounceScript = `(function () {
  if (window.__tdsBounce) return;
  var KF = ${JSON.stringify(BOUNCE_KEYFRAMES)};
  var OPT = ${JSON.stringify(BOUNCE_OPTIONS)};
  var ERR = '[role="alert"], .form-alert, .tds-toast--error, .tds-alert--danger, [data-error]';
  function still() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function bounce(el) {
    if (!el || !el.animate || still()) return;
    if (el.closest && el.closest("[inert], .tds-theme-preview")) return;
    var running = el.getAnimations ? el.getAnimations() : [];
    for (var i = 0; i < running.length; i++) if (running[i].id === "tds-bounce") running[i].cancel();
    try { el.animate(KF, OPT).id = "tds-bounce"; } catch (e) { /* no Web Animations */ }
  }
  window.__tdsBounce = bounce;

  var last = null, lastAt = 0;
  function remember(el) { if (el) { last = el; lastAt = Date.now(); } }
  function blame() {
    if (last && last.isConnected && Date.now() - lastAt < 4000) bounce(last);
    last = null;
  }
  document.addEventListener("submit", function (e) { remember(e.submitter); }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    remember(t && t.closest ? t.closest('button, [role="button"], input[type="submit"], input[type="button"]') : null);
  }, true);
  document.addEventListener("invalid", function (e) { bounce(e.target); blame(); }, true);

  var live = document.readyState !== "loading";
  if (!live) document.addEventListener("DOMContentLoaded", function () { live = true; });
  document.addEventListener("astro:before-swap", function () { live = false; });
  document.addEventListener("astro:after-swap", function () {
    requestAnimationFrame(function () { live = true; });
  });

  function errorIn(node) {
    if (node.nodeType !== 1) return null;
    if (node.matches(ERR)) return node;
    return node.firstElementChild ? node.querySelector(ERR) : null;
  }
  new MutationObserver(function (records) {
    if (!live) return;
    var hits = [];
    function add(el) {
      if (!el || el.getAttribute("data-bounce") === "off" || hits.indexOf(el) >= 0) return;
      if (!(el.textContent || "").trim() && !el.matches("[aria-invalid]")) return;
      hits.push(el);
    }
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes") {
        if (r.target.getAttribute("aria-invalid") === "true" && r.oldValue !== "true") add(r.target);
        continue;
      }
      var found = false;
      for (var j = 0; j < r.addedNodes.length; j++) {
        var n = r.addedNodes[j];
        var err = errorIn(n);
        if (err) { add(err); found = true; }
        if (n.nodeType === 1 && n.matches('[aria-invalid="true"]')) { add(n); found = true; }
      }
      if (!found) {
        var host = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        var owner = host && host.closest ? host.closest(ERR) : null;
        if (owner && (r.type === "characterData" || r.addedNodes.length)) add(owner);
      }
    }
    if (!hits.length) return;
    for (var k = 0; k < hits.length; k++) {
      var nested = false;
      for (var m = 0; m < hits.length; m++) if (m !== k && hits[m].contains(hits[k])) nested = true;
      if (!nested) bounce(hits[k]);
    }
    blame();
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-invalid"],
    attributeOldValue: true,
  });
})();`;
var offscreenAnimationScript = `(function () {
  if (window.__tdsOffscreen || !window.IntersectionObserver || !document.getAnimations) return;
  window.__tdsOffscreen = true;
  var ATTR = "data-tds-offscreen";
  var watched = new WeakSet();
  var ours = new WeakSet();
  function endless(a) {
    var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
    return !!t && t.iterations === Infinity;
  }
  function isCss(a) { return typeof a.animationName === "string"; }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var el = entries[i].target, off = !entries[i].isIntersecting;
      if (off) el.setAttribute(ATTR, ""); else el.removeAttribute(ATTR);
      var list = el.getAnimations ? el.getAnimations() : [];
      for (var j = 0; j < list.length; j++) {
        var a = list[j];
        if (isCss(a) || !endless(a)) continue;
        if (off && a.playState === "running") { a.pause(); ours.add(a); }
        else if (!off && ours.has(a)) { ours.delete(a); a.play(); }
      }
    }
  }, { rootMargin: "128px" });
  function watch(el) {
    if (!el || el.nodeType !== 1 || watched.has(el)) return;
    watched.add(el);
    io.observe(el);
  }
  function scan() {
    var all = document.getAnimations();
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      var el = a.effect && a.effect.target;
      if (!el || !endless(a)) continue;
      watch(el);
      if (!isCss(a) && a.playState === "running" && el.hasAttribute(ATTR)) { a.pause(); ours.add(a); }
    }
  }
  document.addEventListener("animationstart", function (e) {
    var el = e.target;
    if (!el || !el.getAnimations) return;
    var list = el.getAnimations();
    for (var i = 0; i < list.length; i++) if (endless(list[i])) { watch(el); return; }
  }, true);
  var timer = 0;
  function later(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(scan, { timeout: 1000 }); else scan();
    }, ms);
  }
  new MutationObserver(function () { later(400); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "complete") later(0); else window.addEventListener("load", function () { later(0); setTimeout(scan, 3000); });
  document.addEventListener("astro:page-load", function () { later(200); });
})();`;
var SPLASH_SESSION_KEY = "tds-splash";
var SPLASH_MIN_MS = 1400;
var SPLASH_MAX_MS = 2400;
var EASE_OUT = "cubic-bezier(.16,1,.3,1)";
var EASE_CURTAIN = "cubic-bezier(.7,0,.2,1)";
var TILES = [
	[173, 151],
	[251, 233],
	[331, 307]
];
var SPOTS = [
	"31% 23%",
	"72% 61%",
	"13% 83%"
];
var SPLASH_SEASONS = {
	christmas: {
		dots: [
			["#fff", 2.2],
			["rgba(255,255,255,.85)", 3.4],
			["rgba(255,255,255,.7)", 4.6]
		],
		dir: [.1, 1],
		ms: 6e3
	},
	newyear: {
		dots: [
			["#e9b455", 2.6],
			["#ff7a9c", 3.2],
			["#fff3c4", 2]
		],
		dir: [0, -1],
		ms: 4600,
		trail: "#c99a3c"
	},
	easter: {
		dots: [
			["#f9c6d3", 3.6],
			["#cfe8b0", 4.2],
			["#fde7a0", 3.4]
		],
		dir: [.35, 1],
		ms: 7600,
		trail: "#5f8f45"
	},
	halloween: {
		dots: [
			["#ff9a3c", 2.6],
			["#b07cd8", 3.2],
			["#ffc06b", 2]
		],
		dir: [-.1, -1],
		ms: 5200,
		trail: "#d9661f"
	}
};
var layers = (season) => season.dots.map(([colour, r], i) => `radial-gradient(circle at ${SPOTS[i]},${colour} 0 ${r}px,transparent ${r + .6}px)`).join(",");
var drift = (season) => TILES.map(([w, h]) => `${Math.round(season.dir[0] * w)}px ${Math.round(season.dir[1] * h)}px`).join(",");
var SEASON_CSS = [
	"#tds-splash>u::before{content:\"\";position:absolute;inset:0;pointer-events:none;display:none;",
	`background-size:${TILES.map(([w, h]) => `${w}px ${h}px`).join(",")}}`,
	"html[data-season] #tds-splash>u::before{display:block}",
	...Object.entries(SPLASH_SEASONS).flatMap(([name, season]) => [
		`html[data-season=${name}] #tds-splash>u::before{background-image:${layers(season)};`,
		`animation:tds-splash-${name} ${season.ms}ms linear infinite}`,
		`@keyframes tds-splash-${name}{from{background-position:0 0,0 0,0 0}to{background-position:${drift(season)}}}`,
		...season.trail ? [`html[data-season=${name}] #tds-splash>s{background:${season.trail}}`] : []
	])
];
var CSS$1 = [
	"#tds-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff}",
	"#tds-splash.is-out{pointer-events:none}",
	"#tds-splash>s,#tds-splash>u{position:absolute;inset:0;clip-path:inset(0 0 0 0);",
	`transition:clip-path 620ms ${EASE_CURTAIN}}`,
	"#tds-splash>s{background:#a4153f}",
	"#tds-splash>u{background:var(--color-surface-navy,#050f68)}",
	"#tds-splash.is-out>u{clip-path:inset(0 0 100% 0);transition-delay:80ms}",
	"#tds-splash.is-out>s{clip-path:inset(0 0 100% 0);transition-delay:150ms}",
	"#tds-splash>span{position:relative;display:grid;justify-items:center;gap:.6em;padding-inline:1.5rem;",
	"text-align:center;font-size:clamp(1.5rem,1rem + 1.5vw,2.5rem);",
	"transition:transform 300ms cubic-bezier(.4,0,1,1),opacity 300ms linear}",
	"#tds-splash.is-out>span{transform:translateY(-.5em);opacity:0}",
	"#tds-splash b{font:700 1em/1.15 var(--font-display,\"Lato\",\"Helvetica Neue\",Arial,sans-serif);letter-spacing:-.015em}",
	"#tds-splash b>span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}",
	`#tds-splash b>span>span{display:inline-block;animation:tds-splash-rise 700ms ${EASE_OUT} both}`,
	"#tds-splash b>span:nth-of-type(2)>span{animation-delay:90ms}",
	"#tds-splash b>span:nth-of-type(3)>span{animation-delay:180ms}",
	"@keyframes tds-splash-rise{from{transform:translateY(110%)}to{transform:none}}",
	"#tds-splash>span>i{display:flex;gap:.33em;height:.22em}",
	`#tds-splash>span>i>i{border-radius:999px;transform-origin:left;animation:tds-splash-draw 520ms ${EASE_OUT} both}`,
	"#tds-splash>span>i>i:nth-child(1){width:2.35em;background:#a4153f;animation-delay:480ms}",
	"#tds-splash>span>i>i:nth-child(2){width:1.1em;background:#ff7a9c;animation-delay:600ms}",
	"#tds-splash>span>i>i:nth-child(3){width:.68em;background:#e9b455;animation-delay:700ms}",
	"@keyframes tds-splash-draw{from{transform:scaleX(0)}to{transform:none}}",
	"html.tds-splash-lock{overflow:hidden}",
	...SEASON_CSS
].join("");
var splashScript = `(function () {
  try {
    var d = document, r = d.documentElement, w = window, KEY = ${JSON.stringify(SPLASH_SESSION_KEY)};
    var ss, ls = null;
    try { ss = w.sessionStorage; } catch (e) { return; }
    if (!ss) return;
    try { ls = w.localStorage; } catch (e) { ls = null; }

    var comfort = false;
    if (ls) {
      try {
        var c = JSON.parse(ls.getItem(${JSON.stringify(CONSENT_KEY)}) || "null");
        comfort = !!(c && c.v === 2 && c.choices && c.choices.functional === true);
      } catch (e) { comfort = false; }
      if (!comfort) ls.removeItem(KEY);
    }

    var now = Date.now(), seen = !!ss.getItem(KEY);
    if (comfort) {
      var at = Number(ls.getItem(KEY));
      if (at > 0 && now - at < 30 * 864e5) seen = true;
      else ls.setItem(KEY, String(now));
    }
    ss.setItem(KEY, "1");
    // A decision made on this page counts at once: granted, the splash this
    // tab has shown is remembered; withdrawn, the remembered time goes.
    if (ls) w.addEventListener(${JSON.stringify(CONSENT_EVENT)}, function (e) {
      try {
        var granted = !!(e.detail && e.detail.choices && e.detail.choices.functional === true);
        if (granted) { if (!ls.getItem(KEY)) ls.setItem(KEY, String(Date.now())); }
        else ls.removeItem(KEY);
      } catch (err) { /* storage refused: nothing to remember */ }
    });
    if (seen) return;
    if (r.hasAttribute("data-no-splash") || r.hasAttribute("data-a11y-motion")) return;
    if (w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var style = d.createElement("style");
    style.textContent = ${JSON.stringify(CSS$1)};
    var layer = d.createElement("div");
    layer.id = "tds-splash";
    layer.setAttribute("aria-hidden", "true");
    layer.appendChild(d.createElement("s"));
    layer.appendChild(d.createElement("u"));
    var mark = d.createElement("span");
    var name = d.createElement("b");
    ["Tracht", "Digital", "Solutions"].forEach(function (word, i) {
      if (i) name.appendChild(d.createTextNode(" "));
      var mask = d.createElement("span"), inner = d.createElement("span");
      inner.textContent = word;
      mask.appendChild(inner);
      name.appendChild(mask);
    });
    var bar = d.createElement("i");
    for (var k = 0; k < 3; k++) bar.appendChild(d.createElement("i"));
    mark.appendChild(name);
    mark.appendChild(bar);
    layer.appendChild(mark);
    (d.head || r).appendChild(style);
    r.appendChild(layer);
    r.classList.add("tds-splash-lock");

    var done = false;
    function leave() {
      if (done) return;
      done = true;
      setTimeout(function () {
        layer.classList.add("is-out");
        r.classList.remove("tds-splash-lock");
        setTimeout(function () {
          if (layer.parentNode) layer.parentNode.removeChild(layer);
          if (style.parentNode) style.parentNode.removeChild(style);
        }, 800);
      }, Math.max(0, ${SPLASH_MIN_MS} - (Date.now() - now)));
    }
    setTimeout(leave, ${SPLASH_MAX_MS});
    function ready() {
      var h = w.innerHeight, waits = [];
      d.querySelectorAll("img").forEach(function (img) {
        var b = img.getBoundingClientRect();
        if (b.bottom > 0 && b.top < h && b.width > 0 && !img.complete) {
          waits.push(new Promise(function (f) {
            img.addEventListener("load", f, { once: true });
            img.addEventListener("error", f, { once: true });
          }));
        }
      });
      if (d.fonts && d.fonts.ready) waits.push(d.fonts.ready);
      Promise.all(waits).then(leave, leave);
    }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", ready, { once: true });
    else ready();
  } catch (e) { /* a splash must never break a page */ }
})();`;
// node_modules/astro/components/ClientRouter.astro
createAstro("https://astro.build");
var $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ClientRouter;
	const { fallback = "animate" } = Astro.props;
	return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "/node_modules/astro/components/ClientRouter.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/Icon.astro
createAstro("https://astro.build");
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { name, size = 18, class: className } = Astro.props;
	const PATHS = {
		"layout-dashboard": "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>",
		users: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>",
		settings: "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
		"list-checks": "<path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>",
		"external-link": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>",
		package: "<path d=\"m7.5 4.27 9 5.15\"/><path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>",
		"life-buoy": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m4.93 4.93 4.24 4.24\"/><path d=\"m14.83 9.17 4.24-4.24\"/><path d=\"m14.83 14.83 4.24 4.24\"/><path d=\"m9.17 14.83-4.24 4.24\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/>",
		"file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>",
		"book-open": "<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
		inbox: "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>",
		receipt: "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 17.5v-11\"/>",
		"message-circle": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>",
		"message-square": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
		"folder-kanban": "<path d=\"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z\"/><path d=\"M8 10v4\"/><path d=\"M12 10v2\"/><path d=\"M16 10v6\"/>",
		"folder-cog": "<path d=\"M10.5 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5\"/><circle cx=\"18\" cy=\"18\" r=\"3\"/><path d=\"M18 14.5V14\"/><path d=\"M18 22v-.5\"/><path d=\"m21.03 16.25-.4.25\"/><path d=\"m15.37 19.5-.4.25\"/><path d=\"m15.37 16.5.4.25\"/><path d=\"m20.63 19.75.4.25\"/>",
		clock: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>",
		wrench: "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>",
		layout: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>",
		square: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>",
		"chart-line": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>",
		"id-card": "<path d=\"M16 10h2\"/><path d=\"M16 14h2\"/><path d=\"M6.17 15a3 3 0 0 1 5.66 0\"/><circle cx=\"9\" cy=\"11\" r=\"2\"/><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/>",
		"shopping-bag": "<path d=\"M16 10a4 4 0 0 1-8 0\"/><path d=\"M3.103 6.034h17.794\"/><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"/>",
		"refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
		"chevrons-left": "<path d=\"m11 17-5-5 5-5\"/><path d=\"m18 17-5-5 5-5\"/>",
		"chevrons-right": "<path d=\"m6 17 5-5-5-5\"/><path d=\"m13 17 5-5-5-5\"/>",
		search: "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>",
		"chevron-up": "<path d=\"m18 15-6-6-6 6\"/>",
		"chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
		user: "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>",
		"log-out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\"/>",
		"key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
		shield: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>",
		bell: "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>",
		palette: "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>",
		building: "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M9 22v-4h6v4\"/><path d=\"M8 6h.01\"/><path d=\"M16 6h.01\"/><path d=\"M12 6h.01\"/><path d=\"M12 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 10h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 10h.01\"/><path d=\"M8 14h.01\"/>"
	};
	const body = name && PATHS[name] || PATHS.square;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${addAttribute(className, "class")}>${unescapeHTML(body)}</svg>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/Icon.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/config/target.ts
var FRONTEND_TARGET = "admin";
/** localStorage presence-hint key prefix (`<prefix>_authed` / `_authed_exp` / `_confirmed`). */
var HINT_PREFIX = "tds_admin";
var BRAND_SUFFIX = "Panel";
/**
* Central login site (auth.tracht-digital.de). Logged-out/expired visitors are
* bounced here with `?next=<absolute return URL>` instead of an in-app /login
* page; the login site validates `next` against a *.tracht-digital.de allow-list
* and returns them here. Override via `PUBLIC_LOGIN_URL` (e.g. the local tds-auth
* dev server) during development.
*/
var LOGIN_URL = "https://auth.tracht-digital.de";
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/auth.ts
/**
* Panel auth helpers (ported from tds-admin). The real gate is always the
* httpOnly `tds_session` cookie tds-auth-api sets (Domain=.tracht-digital.de, so
* one session works across the admin + customer panels). This module manages the
* NON-sensitive presence hint the inline gate in Layout.astro reads to decide —
* before paint — whether to bounce to /login, and a per-request 401 backstop.
*
* A 401 does NOT automatically mean "logged out": it's confirmed against `/me`
* first, so a single RBAC/resource-scoped 401 can't loop a freshly-logged-in
* user back to login.
*/
var AUTHED_HINT_KEY = `${HINT_PREFIX}_authed`;
var AUTHED_EXP_KEY = `${HINT_PREFIX}_authed_exp`;
var CONFIRMED_KEY = `${HINT_PREFIX}_confirmed`;
/** How long a `/me` confirmation is trusted before the gate re-checks (ms). Keep in sync with the inline gate. */
var CONFIRM_TTL_MS = 6e4;
var AUTH_API_URL = "https://api.tracht-digital.de/auth";
var API_BASE = "https://api.tracht-digital.de";
/** tds-customer-api, reached through the gateway's `/customer` prefix (company list). */
var CUSTOMER_API_URL = `${API_BASE}/customer`;
/** Mark the session present (called right after a successful login / SSO check). */
function setAuthed(expiresAt) {
	try {
		localStorage.setItem(AUTHED_HINT_KEY, "1");
		if (expiresAt) localStorage.setItem(AUTHED_EXP_KEY, String(expiresAt));
		localStorage.setItem(CONFIRMED_KEY, String(Date.now() + CONFIRM_TTL_MS));
	} catch {}
}
function clearAuthed() {
	try {
		localStorage.removeItem(AUTHED_HINT_KEY);
		localStorage.removeItem(AUTHED_EXP_KEY);
		localStorage.removeItem(CONFIRMED_KEY);
	} catch {}
}
/**
* The id of one membership, whichever spelling this token carries.
*
* `company_id` replaced `customer_id` in the rename, and auth-api emits both
* for one release so a token minted before the deploy keeps working. Every
* reader goes through this rather than picking one field — a `?? 0` here would
* quietly scope a request to a company that does not exist.
*/
function companyIdOf(company) {
	return company.companyId ?? company.customerId ?? null;
}
/** The company ids of a principal's memberships, in the order /me reports them. */
function membershipIds(me, only) {
	return (me?.companies ?? []).filter((c) => only === void 0 || only(c)).map(companyIdOf).filter((id) => id !== null);
}
/**
* In-flight/settled `/me` for this page load.
*
* The shell can ask for the principal from several places on one page (the
* profile menu, the profile page, a future company switcher) and the pre-paint
* gate has usually just called `/me` itself. Without this each of them is a
* separate cross-origin round-trip on every navigation. Deliberately a plain
* module-level promise rather than `sessionStorage`: identity is exactly the
* thing that must not be served stale after a logout in another tab, and a
* page load is the right lifetime.
*/
var mePromise = null;
async function fetchMe() {
	if (mePromise === null) {
		mePromise = (async () => {
			try {
				const res = await fetch(`${AUTH_API_URL}/me`, { credentials: "include" });
				return res.ok ? await res.json() : null;
			} catch {
				return null;
			}
		})();
		mePromise = mePromise.then((me) => {
			if (me === null) mePromise = null;
			return me;
		});
	}
	return mePromise;
}
/** Drop the cached principal — call after any write that changes it. */
function invalidateMe() {
	mePromise = null;
}
var redirecting = false;
/**
* Redirect to the central login once, preserving the current location as an
* absolute ?next= (the login site validates it against a *.tracht-digital.de
* allow-list and returns the user here).
*/
function redirectToLogin() {
	if (redirecting) return;
	redirecting = true;
	clearAuthed();
	try {
		document.documentElement.classList.add("auth-checking");
	} catch {}
	const next = encodeURIComponent(location.href);
	location.replace(`${LOGIN_URL}?next=${next}`);
}
/**
* Try to mint a fresh session from the "angemeldet bleiben" cookie.
*
* The session JWT is short-lived on purpose (other services verify it against
* the JWKS and never consult the auth database, so its lifetime is also its
* non-revocability window). Staying signed in for 30 days is therefore this
* exchange, not a longer token — and this is the one place the panels perform
* it. Without it the remember-me cookie would exist and never be used: the
* hourly expiry would still bounce the user to the login.
*
* Returns true only when a new session really was issued.
*/
async function tryRefresh() {
	try {
		if (!(await fetch(`https://api.tracht-digital.de/auth/refresh`, {
			method: "POST",
			credentials: "include"
		})).ok) return false;
		if (!(await fetch(`https://api.tracht-digital.de/auth/me`, { credentials: "include" })).ok) return false;
		setAuthed();
		return true;
	} catch {
		return false;
	}
}
/**
* A 401 is verified against /me before it's treated as a dead session, so a
* single scoped-permission 401 never loops the user to login. Only a /me that
* ALSO 401s — and a refresh that cannot revive it either — is definitive.
*
* Exported so the shell can hand it to tds-shared's `setUnauthorizedHandler`:
* extension islands call the API through `apiFetch`, which has no way to reach
* into the host, so without that registration every extension 401 skipped this
* backstop entirely.
*/
async function onUnauthorized(requestUrl) {
	if (requestUrl.startsWith(`https://api.tracht-digital.de/auth/me`)) {
		if (!await tryRefresh()) redirectToLogin();
		return;
	}
	if (!(await fetch(`https://api.tracht-digital.de/auth/me`, { credentials: "include" })).ok && !await tryRefresh()) redirectToLogin();
}
/**
* fetch wrapper for the panel API. Sends the session cookie, and on a 401
* confirms against /me before deciding the session is dead. Returns the original
* response so callers can handle a legitimate 401 (e.g. RBAC) themselves.
*/
async function frontendFetch(input, init = {}) {
	const url = typeof input === "string" ? input : input.toString();
	const res = await fetch(url, {
		credentials: "include",
		...init
	});
	if (res.status === 401) await onUnauthorized(url);
	return res;
}
/**
* End the session everywhere and return to the central login.
*
* **The verb is DELETE.** tds-auth-api registers `DELETE /logout`
* (`$app->delete('/logout', …)`), and this used to send `POST` — a 405 that
* the `catch` could not even see, because a 405 is a resolved fetch, not a
* thrown one. The local hint was cleared and the user was redirected, so it
* *looked* like it worked; the session row was never revoked and the
* `Domain=.tracht-digital.de` cookie was never expired, so returning to the
* panel signed them straight back in. Nobody caught it because `logout()` had
* no call sites until the profile menu.
*/
async function logout() {
	try {
		await fetch(`${AUTH_API_URL}/logout`, {
			method: "DELETE",
			credentials: "include"
		});
	} catch {}
	invalidateMe();
	clearAuthed();
	location.replace(LOGIN_URL);
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/activeCompany.ts
var KEY = `${HINT_PREFIX}_active_company`;
/** The stored selection, or null when there is none. */
function getActiveCompany() {
	try {
		const raw = localStorage.getItem(KEY);
		if (raw === null) return null;
		const id = Number.parseInt(raw, 10);
		return Number.isFinite(id) && id > 0 ? id : null;
	} catch {
		return null;
	}
}
/** Store a selection, or clear it with `null`. */
function setActiveCompany(id) {
	try {
		if (id === null) localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, String(id));
	} catch {}
}
/**
* The selection to actually use, given what the principal may act as.
*
* A stored id that is no longer a membership is discarded (and cleared), so
* losing access to a company does not leave the panel pinned to it — the
* server would refuse and every list would come back empty with nothing on
* screen to explain why.
*/
function resolveActiveCompany(allowed) {
	const stored = getActiveCompany();
	if (stored !== null && allowed.includes(stored)) return stored;
	if (stored !== null) setActiveCompany(null);
	return allowed[0] ?? null;
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/UserMenu.tsx
/** Menu geometry that has to match `.tds-dropdown` in tds-shared. */
var ICON = {
	user: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "7",
		r: "4"
	})] }),
	key: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }), /* @__PURE__ */ jsx("circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	})] }),
	logout: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
		/* @__PURE__ */ jsx("polyline", { points: "16 17 21 12 16 7" }),
		/* @__PURE__ */ jsx("line", {
			x1: "21",
			x2: "9",
			y1: "12",
			y2: "12"
		})
	] }),
	chevron: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" }),
	building: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("rect", {
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2"
	}), /* @__PURE__ */ jsx("path", { d: "M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" })] }),
	check: /* @__PURE__ */ jsx("polyline", { points: "20 6 9 17 4 12" })
};
function Glyph({ children, size = 16 }) {
	return /* @__PURE__ */ jsx("svg", {
		"aria-hidden": "true",
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children
	});
}
function UserMenu({ compact = false }) {
	const [me, setMe] = useState(null);
	const [loading, setLoading] = useState(true);
	const [companies, setCompanies] = useState([]);
	const [open, setOpen] = useState(false);
	const rootRef = useRef(null);
	const triggerRef = useRef(null);
	const panelRef = useRef(null);
	useEffect(() => {
		let cancelled = false;
		(async () => {
			const principal = await fetchMe();
			if (cancelled) return;
			setMe(principal);
			setLoading(false);
			if (principal && !principal.isAdmin && (principal.companies?.length ?? 0) > 0) try {
				const res = await frontendFetch(`${API_BASE}/me/companies`);
				if (!res.ok) return;
				const body = await res.json();
				if (!cancelled && Array.isArray(body.companies)) setCompanies(body.companies);
			} catch {}
		})();
		return () => {
			cancelled = true;
		};
	}, []);
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event) => {
			if (!rootRef.current?.contains(event.target)) setOpen(false);
		};
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.stopPropagation();
				setOpen(false);
				triggerRef.current?.focus();
			}
		};
		document.addEventListener("mousedown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);
	useEffect(() => {
		if (!open) return;
		panelRef.current?.querySelector("[data-menu-item]")?.focus();
	}, [open]);
	const onPanelKeyDown = useCallback((event) => {
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		event.preventDefault();
		const items = Array.from(panelRef.current?.querySelectorAll("[data-menu-item]") ?? []);
		if (items.length === 0) return;
		items[(items.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
	}, []);
	const label = useMemo(() => me?.label ?? me?.name ?? me?.email ?? "", [me]);
	/**
	* The memberships, as ids, straight from the signed principal.
	*
	* `/me/companies` supplies NAMES and may be unavailable; the ids are what the
	* switcher actually needs, so the list stays usable (as "Firma 12") when the
	* composed API is down — a switcher that disappears whenever a directory
	* lookup fails would strand a multi-company user in the wrong company.
	*/
	const memberIds = useMemo(() => membershipIds(me), [me]);
	const activeId = useMemo(() => resolveActiveCompany(memberIds), [memberIds]);
	const companyName = useCallback((id) => companies.find((c) => c.id === id)?.name ?? `Firma ${id}`, [companies]);
	const companyLine = useMemo(() => {
		if (!me) return "";
		if (me.isAdmin) return "Management";
		if (activeId !== null) return companyName(activeId);
		return companies[0]?.name ?? "";
	}, [
		me,
		companies,
		activeId,
		companyName
	]);
	/**
	* Switching reloads the page.
	*
	* Every island has fetched its data by the time the menu is open, and the
	* active company scopes nearly all of it. A reload is ten honest lines; the
	* alternative is a global invalidation bus that every extension would have to
	* subscribe to — and forgetting to subscribe would show one company's data
	* under another company's name, which is the worst outcome available here.
	*/
	const switchTo = useCallback((id) => {
		setActiveCompany(id);
		location.reload();
	}, []);
	if (loading || !me) return null;
	const passwordHref = `${LOGIN_URL}/passwort?next=${encodeURIComponent(typeof location !== "undefined" ? location.href : "")}`;
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-dropdown",
		ref: rootRef,
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			ref: triggerRef,
			className: "tds-dropdown__trigger",
			"aria-haspopup": "menu",
			"aria-expanded": open,
			onClick: () => setOpen((v) => !v),
			children: [
				/* @__PURE__ */ jsx(Avatar, {
					name: label,
					src: me.hasAvatar ? me.avatarUrl : null,
					seed: me.userId,
					size: "sm",
					decorative: true
				}),
				!compact && /* @__PURE__ */ jsxs("span", {
					className: "min-w-0 hidden sm:block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__label text-sm font-medium",
						children: label
					}), companyLine && /* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__label text-xs",
						style: { color: "var(--color-muted)" },
						children: companyLine
					})]
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					style: { color: "var(--color-muted)" },
					children: /* @__PURE__ */ jsx(Glyph, {
						size: 14,
						children: ICON.chevron
					})
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "sr-only",
					children: ["Profilmenü", label ? ` für ${label}` : ""]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			ref: panelRef,
			className: "tds-dropdown__panel",
			role: "menu",
			"aria-label": "Profilmenü",
			hidden: !open,
			onKeyDown: onPanelKeyDown,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "tds-dropdown__head",
					children: [/* @__PURE__ */ jsx(Avatar, {
						name: label,
						src: me.hasAvatar ? me.avatarUrl : null,
						seed: me.userId,
						decorative: true
					}), /* @__PURE__ */ jsxs("span", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "tds-dropdown__label text-sm font-medium",
								children: label
							}),
							/* @__PURE__ */ jsx("span", {
								className: "tds-dropdown__label text-xs",
								style: { color: "var(--color-muted)" },
								children: me.email
							}),
							companyLine && /* @__PURE__ */ jsx("span", {
								className: "tds-dropdown__label text-xs",
								style: { color: "var(--color-muted)" },
								children: companyLine
							})
						]
					})]
				}),
				memberIds.length > 1 && /* @__PURE__ */ jsxs(Fragment$1, { children: [
					/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
					/* @__PURE__ */ jsx("p", {
						className: "tds-dropdown__caption",
						children: "Firma wechseln"
					}),
					memberIds.map((id) => /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "tds-dropdown__item",
						role: "menuitemradio",
						"aria-checked": id === activeId,
						"data-menu-item": true,
						onClick: () => switchTo(id),
						children: [/* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__icon",
							children: /* @__PURE__ */ jsx(Glyph, { children: id === activeId ? ICON.check : ICON.building })
						}), companyName(id)]
					}, id))
				] }),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				/* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: "/profil",
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.user })
					}), "Profileinstellungen"]
				}),
				/* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: passwordHref,
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.key })
					}), "Passwort ändern"]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					className: "tds-dropdown__item tds-dropdown__item--danger",
					role: "menuitem",
					"data-menu-item": true,
					onClick: () => void logout(),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.logout })
					}), "Abmelden"]
				})
			]
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/BrandWordmark.astro
createAstro("https://astro.build");
var $$BrandWordmark = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BrandWordmark;
	const { class: className = "text-lg" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<strong${addAttribute(["brand-wordmark", className], "class:list")}>Tracht<span class="accent-italic"> ${BRAND_SUFFIX}</span></strong>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/BrandWordmark.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/MobileTopBar.astro
createAstro("https://astro.build");
var $$MobileTopBar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MobileTopBar;
	const { pageLabel } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<header class="lg:hidden sticky top-0 z-40 flex items-center gap-3 px-4 py-3 border-b border-[color:var(--color-line)] bg-[color:var(--color-paper)]"><button type="button" id="nav-drawer-open" class="btn btn-ghost tds-icon-btn" aria-controls="nav-drawer" aria-expanded="false" aria-label="Navigation öffnen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke-linecap="round"></path></svg></button><span class="mobile-brand">${renderComponent($$result, "BrandWordmark", $$BrandWordmark, {})}</span><span class="mobile-page-title" aria-hidden="true">${pageLabel}</span><span class="ml-auto flex items-center gap-1"><button type="button" class="btn btn-ghost tds-icon-btn" data-quick-nav-open aria-haspopup="dialog" aria-expanded="false" aria-label="Suchen (Strg+K)">${renderComponent($$result, "Icon", $$Icon, { "name": "search" })}</button>${renderComponent($$result, "ThemeToggle", ThemeToggle, {
		"client:idle": true,
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/components",
		"client:component-export": "ThemeToggle"
	})}${renderComponent($$result, "UserMenu", UserMenu, {
		"client:idle": true,
		"compact": true,
		"client:component-hydration": "idle",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/UserMenu.tsx",
		"client:component-export": "default"
	})}</span></header>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/MobileTopBar.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/navGroups.ts
/**
* Collapsible nav groups: the headings of the rail and the drawer fold their
* rows away. The choice is per device, like the rail's own collapse.
*
* NavList's inline script applies the stored state before the first paint and
* reads the same key; keep the two in step. The row of the current page stays
* visible in a closed group (CSS in NavList), so nobody loses their place.
*/
var NAV_GROUPS_KEY = "tds-panel-nav-closed";
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/revealNav.ts
/**
* The last grant, so the next page paints its nav complete instead of popping
* rows in when /me answers (nearly every admin row carries a permission). It is
* a hint for the paint only: `revealNav` re-applies the live answer in BOTH
* directions, so a stale cache — another account on this browser — is corrected
* within one request. The inline script in NavList reads the same key.
*/
var REVEAL_CACHE_KEY = `${HINT_PREFIX}_reveal`;
/**
* Whether `grant` reveals an element gated on `condition` or `permission` —
* the rule `applyReveal` applies to markup, for code that filters data
* instead (the quick search). Only call it for something that IS gated: with
* neither argument it answers "admins only", as a bare attribute always did.
*/
function isGranted(grant, condition, permission) {
	if (condition !== void 0 && condition !== "") return grant.flags[condition] === true;
	return grant.admin || permission !== void 0 && grant.permissions.includes(permission);
}
/** The last grant from localStorage, or null when there is none (or no storage). */
function cachedGrant() {
	try {
		const raw = localStorage.getItem(REVEAL_CACHE_KEY);
		if (!raw) return null;
		const g = JSON.parse(raw);
		if (!g || typeof g !== "object") return null;
		return {
			flags: g.flags && typeof g.flags === "object" ? g.flags : {},
			admin: g.admin === true,
			permissions: Array.isArray(g.permissions) ? g.permissions : []
		};
	} catch {
		return null;
	}
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/NavList.astro
createAstro("https://astro.build");
var $$NavList = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NavList;
	const { sections } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<nav class="px-2 pb-6 flex flex-col gap-0.5" aria-label="Hauptnavigation" data-astro-cid-5rfp7hbf>${sections.map((section) => renderTemplate`<div class="nav-group flex flex-col gap-0.5"${addAttribute(section.key, "data-nav-group")}${addAttribute(section.hue ? `--nav-hue: ${section.hue}` : void 0, "style")} data-astro-cid-5rfp7hbf>${section.label ? renderTemplate`<button type="button" class="btn nav-group-label nav-group-toggle" data-nav-group-toggle aria-expanded="true" data-astro-cid-5rfp7hbf><span data-astro-cid-5rfp7hbf>${section.label}</span>${renderComponent($$result, "Icon", $$Icon, {
		"name": "chevron-down",
		"data-astro-cid-5rfp7hbf": true
	})}</button>` : null}${section.items.map((item) => renderTemplate`<a${addAttribute([
		"nav-item",
		"px-3 py-1.5",
		item.active && "nav-item--active"
	], "class:list")}${addAttribute(item.href, "href")}${addAttribute(item.id, "data-nav")}${addAttribute(item.external ? `${item.label} (neuer Tab)` : item.label, "data-tip")}${addAttribute(item.active ? "page" : void 0, "aria-current")}${addAttribute(item.revealFor, "data-reveal-for")}${addAttribute(item.permission, "data-reveal-permission")}${addAttribute(item.revealFor !== void 0 || item.permission !== void 0, "hidden")}${addAttribute(item.external ? "_blank" : void 0, "target")}${addAttribute(item.external ? "noopener noreferrer" : void 0, "rel")} data-astro-cid-5rfp7hbf><span class="nav-item__icon" data-astro-cid-5rfp7hbf>${renderComponent($$result, "Icon", $$Icon, {
		"name": item.icon,
		"data-astro-cid-5rfp7hbf": true
	})}</span><span class="nav-item__label" data-astro-cid-5rfp7hbf>${item.label}</span></a>`)}</div>`)}<script>(function(){${defineScriptVars({
		key: REVEAL_CACHE_KEY,
		groupsKey: NAV_GROUPS_KEY
	})}
    (function () {
      try {
        var shut = JSON.parse(localStorage.getItem(groupsKey) || "[]");
        var groups = document.currentScript.parentElement.querySelectorAll("[data-nav-group]");
        for (var j = 0; j < groups.length; j++) {
          if (shut.indexOf(groups[j].getAttribute("data-nav-group")) === -1) continue;
          groups[j].setAttribute("data-nav-closed", "");
          groups[j].querySelector("[data-nav-group-toggle]").setAttribute("aria-expanded", "false");
        }
      } catch (e) {}
      try {
        var g = JSON.parse(localStorage.getItem(key) || "null");
        var nav = document.currentScript && document.currentScript.parentElement;
        if (!g || !nav) return;
        var rows = nav.querySelectorAll("[data-reveal-for], [data-reveal-permission]");
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i], c = r.getAttribute("data-reveal-for"), p = r.getAttribute("data-reveal-permission");
          r.hidden = c ? g.flags[c] !== true : !(g.admin || (p && g.permissions.indexOf(p) !== -1));
        }
      } catch (e) {}
    })();
  })();<\/script></nav>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/NavList.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/NavDrawer.astro
createAstro("https://astro.build");
var $$NavDrawer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NavDrawer;
	const { navSections } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="nav-drawer lg:hidden" id="nav-drawer" data-open="false"><div class="nav-drawer-backdrop" data-nav-drawer-close></div><div class="nav-drawer-panel"><div class="px-4 py-4 flex items-center gap-2">${renderComponent($$result, "BrandWordmark", $$BrandWordmark, {})}<button type="button" class="btn btn-ghost tds-icon-btn ml-auto" data-nav-drawer-close aria-label="Navigation schließen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"></path></svg></button></div>${renderComponent($$result, "NavList", $$NavList, { "sections": navSections })}</div></div>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/NavDrawer.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SidebarRail.astro
createAstro("https://astro.build");
var $$SidebarRail = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SidebarRail;
	const { navSections } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<aside class="portal-sidebar hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-dvh w-60 shrink-0 border-r" data-astro-cid-iesrervm><div class="sidebar-head px-4 py-4 flex items-center gap-2" data-astro-cid-iesrervm><span class="sidebar-hide-collapsed" data-astro-cid-iesrervm>${renderComponent($$result, "BrandWordmark", $$BrandWordmark, { "data-astro-cid-iesrervm": true })}</span></div><!-- Half outside, on the edge it moves. --><button type="button" class="btn sidebar-expand" data-sidebar-toggle aria-controls="panel-nav" aria-expanded="true" aria-label="Navigation einklappen" data-astro-cid-iesrervm><span data-expanded-icon data-astro-cid-iesrervm>${renderComponent($$result, "Icon", $$Icon, {
		"name": "chevrons-left",
		"data-astro-cid-iesrervm": true
	})}</span><span data-collapsed-icon hidden data-astro-cid-iesrervm>${renderComponent($$result, "Icon", $$Icon, {
		"name": "chevrons-right",
		"data-astro-cid-iesrervm": true
	})}</span></button><div id="panel-nav" class="flex-1 overflow-y-auto" data-astro-cid-iesrervm>${renderComponent($$result, "NavList", $$NavList, {
		"sections": navSections,
		"data-astro-cid-iesrervm": true
	})}</div><div class="sidebar-foot mt-auto px-4 py-3 flex items-center gap-2" data-astro-cid-iesrervm><!-- The ThemeToggle moved to the top bar, where it sits next to
         the profile menu that now owns the rest of "my account".
         Two toggles on one page would be two controls for one
         setting. The target label stays: it is the only thing in
         the rail that says which product this is. --><span class="sidebar-hide-collapsed text-xs" style="color: var(--color-muted)" data-astro-cid-iesrervm>${"Management"}</span></div></aside>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SidebarRail.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/settingsSections.ts
/**
* The Einstellungen page's sections as data: the base-service ones the host
* renders itself, plus whatever the extensions contribute.
*
* One list for the page, its section index and the quick search, so a
* section's title is written once. The page still renders the base sections'
* islands itself (Astro cannot hydrate a component named by a string).
*/
/**
* Admin-product only: SMTP, Stripe, CORS and the sitemap configure the
* platform. Order is the page order.
*/
var BASE_SETTINGS = [
	{
		id: "mail",
		label: "E-Mail (SMTP)"
	},
	{
		id: "mail-templates",
		label: "E-Mail-Vorlagen"
	},
	{
		id: "stripe",
		label: "Zahlungen (Stripe)"
	},
	{
		id: "cors",
		label: "CORS / Freigegebene Origins"
	},
	{
		id: "sitemap",
		label: "Suchmaschinen (Sitemap)"
	}
];
/** Every section in page order: base first, then the extensions'. */
function settingsSections(extensions) {
	return [...BASE_SETTINGS, ...extensions.map((s) => ({
		id: s.id,
		label: s.label,
		permission: s.permission
	}))];
}
/** The index's headings, in display order. */
var GROUPS = [
	{
		id: "communication",
		label: "Kommunikation"
	},
	{
		id: "content",
		label: "Website und Inhalte"
	},
	{
		id: "sales",
		label: "Verkauf und Abrechnung"
	},
	{
		id: "platform",
		label: "Technik und Zugänge"
	},
	{
		id: "other",
		label: "Weitere"
	}
];
/**
* Which heading a section stands under. A section nobody assigned lands under
* "Weitere", so a new extension shows up without a change here.
*/
var GROUP_OF = {
	mail: "communication",
	"mail-templates": "communication",
	"support-tickets": "communication",
	"live-chat-cta": "communication",
	"blog-cms": "content",
	"website-cms": "content",
	opensource: "content",
	tools: "content",
	cards: "content",
	sitemap: "content",
	stripe: "sales",
	billing: "sales",
	lexware: "sales",
	shop: "sales",
	referrals: "sales",
	cors: "platform",
	analytics: "platform",
	ai: "platform"
};
/** The sections under their headings; a heading without sections is left out. */
function groupSections(sections) {
	return GROUPS.map((group) => ({
		...group,
		sections: sections.filter((s) => (Object.hasOwn(GROUP_OF, s.id) ? GROUP_OF[s.id] : "other") === group.id)
	})).filter((group) => group.sections.length > 0);
}
/**
* The reveal attributes a section (and anything pointing at it) carries: a
* section without `permission` is platform-admin only.
*/
function sectionReveal(section) {
	return section.permission ? { permission: section.permission } : { revealFor: "platform-admin" };
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/quickNav.ts
var SETTINGS_GROUP_LABEL = "Einstellungen";
/** Flatten the nav model and the settings sections into one search list. */
function quickEntries(sections, settings) {
	const entries = [];
	for (const section of sections) for (const item of section.items) entries.push({
		href: item.href,
		label: item.label,
		group: section.label ?? "Start",
		icon: item.icon,
		external: item.external,
		revealFor: item.revealFor,
		permission: item.permission
	});
	for (const section of settings) entries.push({
		href: `/einstellungen#settings-${section.id}`,
		label: section.label,
		group: SETTINGS_GROUP_LABEL,
		icon: "settings",
		...sectionReveal(section)
	});
	return entries;
}
/**
* Entries `grant` may see. Without a grant (first visit, storage off) only
* the ungated entries are offered; the next page has the cache.
*/
function visibleEntries(entries, grant) {
	return entries.filter((e) => {
		if (!e.revealFor && !e.permission) return true;
		return grant !== null && isGranted(grant, e.revealFor, e.permission);
	});
}
/** Lower case, no diacritics, ß → ss — so "anfrage" finds "Anfragen" and "gruss" finds "Grüße". */
function fold(text) {
	return text.toLocaleLowerCase("de").normalize("NFD").replace(/\p{M}+/gu, "").replace(/ß/g, "ss");
}
/**
* Rank for one entry against the folded query terms; null when a term is
* missing. Lower is better: label prefix, then a word in the label starting
* with the term, then anywhere in the label, then only in the group.
*/
function rank(entry, terms) {
	const label = fold(entry.label);
	const group = fold(entry.group);
	let worst = 0;
	for (const term of terms) {
		let r;
		if (label.startsWith(term)) r = 0;
		else if (new RegExp(`[^\\p{L}\\p{N}]${escapeRegExp(term)}`, "u").test(label)) r = 1;
		else if (label.includes(term)) r = 2;
		else if (group.includes(term)) r = 3;
		else return null;
		worst = Math.max(worst, r);
	}
	return worst;
}
function escapeRegExp(text) {
	return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
/**
* Filter and order `entries` for `query`. An empty query keeps the given
* order (the nav's own, grouped); otherwise best rank first, ties in nav order.
*/
function searchEntries(entries, query) {
	const terms = fold(query).split(/\s+/).filter(Boolean);
	if (terms.length === 0) return [...entries];
	const ranked = [];
	entries.forEach((entry, i) => {
		const r = rank(entry, terms);
		if (r !== null) ranked.push({
			entry,
			r,
			i
		});
	});
	ranked.sort((a, b) => a.r - b.r || a.i - b.i);
	return ranked.map((x) => x.entry);
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/QuickNav.tsx
/** Elements that open the search; server-rendered in both headers by the Layout. */
var OPEN_SELECTOR = "[data-quick-nav-open]";
/**
* The quick search: Strg/⌘+K (or "/" outside a text field, or a search button
* in the top bar) opens a dialog that jumps to any page or settings section.
*
* Mounted ONCE per page, outside both headers: the desktop bar is
* `display: none` below `lg` and the mobile one above it, and a `<dialog>`
* inside a hidden ancestor never renders, top layer or not. The triggers are
* plain buttons the Layout renders; this listens for them on the document.
*
* Results are real links. Enter clicks the active one, so the ClientRouter
* handles the navigation like any other nav click, an external entry opens
* its new tab natively, and a middle click still works.
*
* Built on the native `<dialog>` like tds-shared's ConfirmDialog (`.tds-modal`
* carries the `margin: auto` that centres it); Escape closes it and focus
* returns to whatever opened it.
*/
function QuickNav({ entries }) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState(0);
	const [visible, setVisible] = useState(() => visibleEntries(entries, null));
	const dialogRef = useRef(null);
	const inputRef = useRef(null);
	const listRef = useRef(null);
	const openerRef = useRef(null);
	const listId = useId();
	const titleId = useId();
	const results = useMemo(() => searchEntries(visible, query), [visible, query]);
	const show = useCallback(() => {
		openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		setVisible(visibleEntries(entries, cachedGrant()));
		setQuery("");
		setActive(0);
		setOpen(true);
	}, [entries]);
	const hide = useCallback(() => setOpen(false), []);
	useEffect(() => {
		const onKey = (e) => {
			if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
				e.preventDefault();
				if (dialogRef.current?.open) hide();
				else show();
				return;
			}
			if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping(e.target)) {
				if (dialogRef.current?.open) return;
				e.preventDefault();
				show();
			}
		};
		const onClick = (e) => {
			if (!(e.target instanceof Element ? e.target.closest("[data-quick-nav-open]") : null)) return;
			e.preventDefault();
			show();
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("click", onClick);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("click", onClick);
		};
	}, [show, hide]);
	useEffect(() => {
		const el = dialogRef.current;
		if (!el) return;
		if (open && !el.open) {
			if (typeof el.showModal === "function") el.showModal();
			else el.setAttribute("open", "");
			inputRef.current?.focus();
			for (const t of document.querySelectorAll(OPEN_SELECTOR)) t.setAttribute("aria-expanded", "true");
		} else if (!open && el.open) {
			if (typeof el.close === "function") el.close();
			else el.removeAttribute("open");
			for (const t of document.querySelectorAll(OPEN_SELECTOR)) t.setAttribute("aria-expanded", "false");
			if (openerRef.current?.isConnected) openerRef.current.focus();
		}
	}, [open]);
	useEffect(() => {
		const el = dialogRef.current;
		if (!el) return;
		const onCancel = (e) => {
			e.preventDefault();
			hide();
		};
		el.addEventListener("cancel", onCancel);
		return () => el.removeEventListener("cancel", onCancel);
	}, [hide]);
	useEffect(() => {
		(listRef.current?.querySelector(`[data-index="${active}"]`))?.scrollIntoView?.({ block: "nearest" });
	}, [active, results]);
	const onInputKey = (e) => {
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActive((i) => results.length === 0 ? 0 : (i + 1) % results.length);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActive((i) => results.length === 0 ? 0 : (i - 1 + results.length) % results.length);
		} else if (e.key === "Home") {
			e.preventDefault();
			setActive(0);
		} else if (e.key === "End") {
			e.preventDefault();
			setActive(Math.max(0, results.length - 1));
		} else if (e.key === "Enter") {
			e.preventDefault();
			listRef.current?.querySelector(`[data-index="${active}"]`)?.click();
		}
	};
	const optionId = (i) => `${listId}-o${i}`;
	const grouped = query.trim() === "";
	return /* @__PURE__ */ jsx("dialog", {
		ref: dialogRef,
		className: "tds-modal quick-nav",
		"aria-labelledby": titleId,
		onClick: (e) => {
			if (e.target === e.currentTarget) hide();
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "tds-modal__panel quick-nav__panel",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "sr-only",
					id: titleId,
					children: "Schnellsuche"
				}),
				/* @__PURE__ */ jsx("input", {
					ref: inputRef,
					className: "field-boxed",
					type: "search",
					role: "combobox",
					"aria-label": "Seite oder Einstellung suchen",
					"aria-expanded": "true",
					"aria-controls": listId,
					"aria-autocomplete": "list",
					"aria-activedescendant": results.length > 0 ? optionId(active) : void 0,
					placeholder: "Seite oder Einstellung suchen …",
					autoComplete: "off",
					spellCheck: false,
					value: query,
					onChange: (e) => {
						setQuery(e.target.value);
						setActive(0);
					},
					onKeyDown: onInputKey
				}),
				/* @__PURE__ */ jsx("div", {
					ref: listRef,
					id: listId,
					role: "listbox",
					"aria-label": "Treffer",
					className: "quick-nav__list",
					children: results.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "tds-empty quick-nav__empty",
						role: "presentation",
						children: "Keine Seite gefunden."
					}) : results.map((entry, i) => /* @__PURE__ */ jsx(QuickOption, {
						entry,
						id: optionId(i),
						index: i,
						selected: i === active,
						caption: grouped && (i === 0 || results[i - 1].group !== entry.group) ? entry.group : null,
						showGroup: !grouped,
						onHover: () => setActive(i),
						onPick: hide
					}, `${entry.group}|${entry.href}`))
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "marginalia quick-nav__hint",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ jsx("kbd", { children: "↑" }),
						" ",
						/* @__PURE__ */ jsx("kbd", { children: "↓" }),
						" auswählen · ",
						/* @__PURE__ */ jsx("kbd", { children: "Enter" }),
						" öffnen · ",
						/* @__PURE__ */ jsx("kbd", { children: "Esc" }),
						" schließen"
					]
				})
			]
		})
	});
}
function QuickOption({ entry, id, index, selected, caption, showGroup, onHover, onPick }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [caption ? /* @__PURE__ */ jsx("p", {
		className: "tds-dropdown__caption",
		role: "presentation",
		children: caption
	}) : null, /* @__PURE__ */ jsxs("a", {
		id,
		role: "option",
		"aria-selected": selected,
		"data-index": index,
		tabIndex: -1,
		className: "tds-dropdown__item quick-nav__option",
		href: entry.href,
		target: entry.external ? "_blank" : void 0,
		rel: entry.external ? "noopener noreferrer" : void 0,
		onMouseMove: onHover,
		onClick: onPick,
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "tds-dropdown__label",
				children: entry.label
			}),
			entry.external ? /* @__PURE__ */ jsx("span", {
				className: "quick-nav__meta",
				children: "neuer Tab"
			}) : null,
			showGroup ? /* @__PURE__ */ jsx("span", {
				className: "quick-nav__meta",
				children: entry.group
			}) : null
		]
	})] });
}
/** A keystroke meant for a text field ("/" in a search box) is not a shortcut. */
function isTyping(target) {
	if (!(target instanceof HTMLElement)) return false;
	if (target.isContentEditable) return true;
	const tag = target.tagName;
	if (tag === "TEXTAREA" || tag === "SELECT") return true;
	if (tag !== "INPUT") return false;
	const type = target.type;
	return ![
		"checkbox",
		"radio",
		"button",
		"submit",
		"reset",
		"range",
		"color",
		"file"
	].includes(type);
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/AuthGate.astro
var $$AuthGate = createComponent(($$result, $$props, $$slots) => {
	const authApiUrl = "https://api.tracht-digital.de/auth";
	const hintKey = `${HINT_PREFIX}_authed`;
	const expKey = `${HINT_PREFIX}_authed_exp`;
	const confirmedKey = `${HINT_PREFIX}_confirmed`;
	return renderTemplate`<style>
  html.auth-checking body { visibility: hidden; }
  html.auth-checking::before {
    content: ""; position: fixed; inset: 0; z-index: 2147483646;
    background: var(--tds-panel-canvas, #f1efec);
  }
  html[data-theme="dark"].auth-checking::before { background: var(--tds-panel-canvas, #0f1223); }
  html.auth-checking::after {
    content: ""; position: fixed; inset: 0; margin: auto; z-index: 2147483647;
    width: 2.25rem; height: 2.25rem; border-radius: 9999px;
    border: 3px solid color-mix(in srgb, var(--color-primary, #050f68) 20%, transparent);
    border-top-color: var(--color-primary, #050f68);
    animation: tds-auth-spin 0.7s cubic-bezier(0.5, 0.15, 0.5, 0.85) infinite;
  }
  @keyframes tds-auth-spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) {
    html.auth-checking::after {
      animation: none;
      border-color: color-mix(in srgb, var(--color-primary, #050f68) 35%, transparent);
    }
  }
</style><script>(function(){${defineScriptVars({
		authApiUrl,
		loginUrl: LOGIN_URL,
		hintKey,
		expKey,
		confirmedKey
	})}
  (function () {
    function redirect() {
      // Bounce to the central login (auth.tracht-digital.de) with an
      // ABSOLUTE return URL — it validates ?next= against an allow-list
      // and sends the user back here after login.
      var next = encodeURIComponent(location.href);
      location.replace(loginUrl + "?next=" + next);
    }
    function clear() {
      try {
        localStorage.removeItem(hintKey);
        localStorage.removeItem(expKey);
        localStorage.removeItem(confirmedKey);
      } catch (e) {}
    }
    var hint, exp, okUntil;
    try {
      hint = localStorage.getItem(hintKey);
      exp = localStorage.getItem(expKey);
      okUntil = localStorage.getItem(confirmedKey);
    } catch (e) { hint = null; }

    // A hint with a known-past expiry means the local session lapsed —
    // drop it and fall through to a fresh /me probe (the shared SSO
    // cookie may still be valid from another panel).
    if (hint) {
      var expMs = exp ? Number(exp) : NaN;
      if (Number.isFinite(expMs) && expMs <= Date.now()) { clear(); hint = null; }
    }

    // Fresh confirmation → paint immediately (only trusted with a hint).
    if (hint) {
      var okMs = okUntil ? Number(okUntil) : NaN;
      if (Number.isFinite(okMs) && okMs > Date.now()) return;
    }

    // Otherwise confirm against /me before revealing. This also covers
    // arriving fresh from the central login: the SSO cookie is set but
    // there is no local hint yet (localStorage is per-origin — the login
    // site cannot write this panel's). On success we SEED the hint here,
    // so we must NOT redirect on a missing hint (that would loop against
    // the login site, which sees a valid cookie and bounces straight
    // back). Only a 401 from /me is a real logout.
    document.documentElement.classList.add("auth-checking");
    function reveal() {
      try {
        localStorage.setItem(hintKey, "1");
        localStorage.setItem(confirmedKey, String(Date.now() + 60000));
      } catch (e) {}
      document.documentElement.classList.remove("auth-checking");
    }
    fetch(authApiUrl + "/me", { credentials: "include" }).then(function (res) {
      if (res.ok) { reveal(); return; }
      // Not logged in *yet*. A device with "angemeldet bleiben" holds a
      // 30-day cookie that can mint a fresh session — the session JWT
      // itself is deliberately short-lived, so without this exchange the
      // remembered login would still bounce to the login page every hour.
      return fetch(authApiUrl + "/refresh", { method: "POST", credentials: "include" })
        .then(function (r) {
          if (!r.ok) { clear(); redirect(); return; }
          reveal();
        });
    }).catch(function () {
      document.documentElement.classList.remove("auth-checking");
    });
  })();
})();<\/script>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/AuthGate.astro", void 0);
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/baseNav.ts
function baseNav(target) {
	const admin = target === "admin";
	return [
		{
			href: "/",
			label: "Dashboard",
			id: void 0,
			icon: "layout-dashboard",
			order: 0,
			group: "start"
		},
		{
			href: "/users",
			label: "Benutzer",
			id: "users",
			icon: "users",
			order: 1,
			revealFor: "platform-admin"
		},
		{
			href: "/firma",
			label: "Meine Firma",
			id: "firma",
			icon: "building",
			order: 2,
			revealFor: "company-or-platform-admin"
		},
		{
			href: "/wiki",
			label: admin ? "API-Referenz" : "Hilfe",
			id: "wiki",
			icon: admin ? "book-open" : "life-buoy",
			order: admin ? 6 : 3,
			group: admin ? "system" : void 0
		},
		{
			href: "/einstellungen",
			label: "Einstellungen",
			id: "einstellungen",
			icon: "settings",
			order: 4,
			group: "system",
			revealFor: "platform-admin"
		},
		...admin ? ADMIN_ONLY.map((row) => ({ ...row })) : []
	];
}
/**
* Rows only the management product shows. The routes exist in both targets
* (one route list); the API gates each of them on `isAdmin` regardless of who
* finds them.
*/
var ADMIN_ONLY = [
	{
		href: "/einrichtung",
		label: "Einrichtung",
		id: "einrichtung",
		icon: "list-checks",
		order: 4.5,
		group: "system",
		revealFor: "platform-admin"
	},
	{
		href: "/zeitplaene",
		label: "Zeitpläne",
		id: "zeitplaene",
		icon: "clock",
		order: 4.7,
		group: "system",
		revealFor: "platform-admin"
	},
	{
		href: "/sichtbarkeit",
		label: "Sichtbarkeit",
		id: "sichtbarkeit",
		icon: "search",
		order: 80,
		group: "content",
		revealFor: "platform-admin"
	},
	{
		href: "/module",
		label: "Module",
		id: "module",
		icon: "package",
		order: 5,
		group: "system"
	},
	{
		href: "https://tools.tracht-digital.de",
		label: "Tools-Website",
		id: "tools-site",
		icon: "external-link",
		group: "tools",
		order: 90,
		external: true
	}
];
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/panelHues.ts
/**
* Wayfinding colour + labels for the composed nav and the dashboard.
*
* tds-shared's app.css has always driven its colour-coding off two custom
* properties — `--nav-hue` on a nav section and (new in 0.15.0)
* `--tds-widget-hue` on a dashboard slot. Nothing ever set either, so every
* nav item fell back to the rail's white and every widget to the same
* accent: the rail was one grey column and the dashboard a dozen identical
* cards. This module is what assigns them.
*
* WHY HOST-SIDE AND NOT IN THE MANIFEST. `WidgetManifest` has no `icon` or
* `hue` field, and adding them would mean a `frontend-contract` minor plus a
* release of all 13 extensions before a single pixel changed. Deriving both
* from the id the extension already declares gets the same result with no
* cross-repo churn. If extensions ever want to override their own colour,
* that is an additive contract minor and this becomes the fallback.
*
* Everything here degrades: an unknown key gets a stable hashed hue and the
* `square` icon, so a brand-new extension is colour-coded on first build.
*/
/** The categorical palette, in the order the hash cycles through it. */
var CATEGORICAL = [
	"var(--color-cat-violet)",
	"var(--color-cat-teal)",
	"var(--color-cat-amber)",
	"var(--color-cat-rose)",
	"var(--color-cat-cyan)"
];
/**
* Deliberate hues for the keys that exist today, so related surfaces agree:
* the Tickets nav row, the "Offene Tickets" widget and the tickets pages all
* read cyan. Chosen for separation in the rail, not per-extension taste.
*/
var HUES = {
	verwaltung: "var(--tds-panel-accent)",
	support: "var(--color-cat-cyan)",
	abrechnung: "var(--color-cat-amber)",
	content: "var(--color-cat-violet)",
	work: "var(--color-cat-teal)",
	tools: "var(--color-info)",
	allgemein: "var(--color-muted)",
	system: "var(--color-ink)",
	"tickets-open": "var(--color-cat-cyan)",
	"contact-new": "var(--color-cat-rose)",
	"live-chat-open": "var(--color-cat-cyan)",
	"time-week": "var(--color-cat-teal)",
	"blog-cms-posts": "var(--color-cat-violet)",
	"website-cms-sections": "var(--color-cat-violet)",
	"customers-count": "var(--color-info)",
	"lexware-invoices": "var(--color-cat-amber)",
	"billing-open": "var(--color-cat-amber)",
	"projects-active": "var(--color-cat-teal)",
	"documents-count": "var(--color-info)",
	"messages-unread": "var(--color-cat-rose)",
	"tools-status": "var(--color-cat-violet)",
	"analytics-visits": "var(--color-info)"
};
/**
* Icons for dashboard widgets. Nav icons come from the manifest
* (`NavEntry.icon`); widgets have no such field, so they are mapped here by
* id and fall back to the `square` glyph.
*/
var WIDGET_ICONS = {
	"tickets-open": "life-buoy",
	"contact-new": "inbox",
	"live-chat-open": "message-circle",
	"time-week": "clock",
	"blog-cms-posts": "book-open",
	"website-cms-sections": "layout",
	"customers-count": "users",
	"lexware-invoices": "receipt",
	"billing-open": "file-text",
	"projects-active": "folder-kanban",
	"documents-count": "file-text",
	"messages-unread": "message-square",
	"tools-status": "wrench",
	"analytics-visits": "chart-line",
	"website-cms-sites": "layout",
	"shop-summary": "shopping-bag",
	"shop-sync": "refresh-cw",
	"shop-picks": "shopping-bag",
	"cards-widget": "id-card",
	"freelancer-pool-new": "users",
	"opensource-widget": "package"
};
/**
* Display labels for nav group ids. Extensions declare `group` as a bare id
* and `.nav-group-label` uppercases it, so the rail read
* "SUPPORT / ABRECHNUNG / CONTENT / WORK" — a German/English mix of raw
* identifiers. Anything not listed falls back to Capitalised(id), which is
* already correct for the German ones.
*/
var GROUP_LABELS = {
	verwaltung: "Verwaltung",
	support: "Support",
	abrechnung: "Abrechnung",
	content: "Content",
	work: "Arbeit",
	allgemein: "Allgemein",
	system: "System"
};
/**
* Fold a group id to its canonical key. Extensions are free to write
* "Verwaltung", "verwaltung" or " Verwaltung " and all three must land in
* the SAME section as the base shell's own nav — otherwise the rail grows a
* duplicate heading with one orphaned link under it.
*/
function normaliseGroup(group) {
	return (group ?? "Allgemein").trim().toLowerCase();
}
/** Human label for a normalised group key. */
function groupLabel(key) {
	return GROUP_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}
/**
* djb2-ish string hash. Only needs to be stable and well-spread across five
* buckets — the same key must pick the same hue on every build, or the nav
* would change colour between deploys.
*/
function hash(key) {
	let h = 5381;
	for (let i = 0; i < key.length; i++) h = (h << 5) + h + key.charCodeAt(i) >>> 0;
	return h;
}
/**
* The wayfinding hue for a nav group or widget id, as a CSS value ready to
* drop into a `--nav-hue` / `--tds-widget-hue` inline style. Never returns
* empty: an unmapped key gets a stable categorical hue.
*/
function hueForKey(key) {
	if (!key) return "var(--tds-panel-accent)";
	const known = HUES[key] ?? HUES[normaliseGroup(key)];
	if (known) return known;
	return CATEGORICAL[hash(key) % CATEGORICAL.length];
}
/** The icon key for a dashboard widget id. Unknown → the square fallback. */
function widgetIcon(id) {
	return id && WIDGET_ICONS[id] || "square";
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/navModel.ts
/**
* The panel's nav model: base entries and the composed registry, grouped into
* the sections the rail, the drawer, the quick search and the mobile header
* title all read.
*
* It used to live inline in Layout.astro, which neither vitest nor `tsc`
* compiles, so the grouping rules had no test at all.
*
* ### Section order
*
*   1. `start`      — the Dashboard on its own, without a heading. It is where
*                     every session begins, not one administrative task among
*                     others.
*   2. `verwaltung` — the day-to-day administration (users, companies, …).
*   3. extension groups, in first-appearance order.
*   4. `system`     — configuring the platform itself (Einstellungen,
*                     Einrichtung, Module, API-Referenz). Rarely visited, so it
*                     sits last instead of between the Dashboard and the work.
*
* `start` and `system` belong to the host: base entries may name them even
* though no extension creates them. Any other group a base entry names is
* joined only if an extension created it — a heading over one lone external
* link reads as a bug.
*/
var START_GROUP = "start";
var BASE_GROUP = "verwaltung";
var SYSTEM_GROUP = "system";
/** Normalised path: no trailing slash, the root stays `/`. */
function normalisePath(p) {
	const trimmed = p.replace(/\/+$/, "");
	return trimmed === "" ? "/" : trimmed;
}
/**
* Whether `href` is the page at `pathname`. The Dashboard matches only exactly;
* every other entry also matches its subtree. Normalised so
* `trailingSlash: "ignore"` and the `build.format: "directory"` output both
* match. An absolute URL never matches a pathname.
*/
function isActivePath(href, pathname) {
	const here = normalisePath(pathname);
	const h = normalisePath(href);
	return h === "/" ? here === "/" : here === h || here.startsWith(h + "/");
}
/** Order first; a tie falls back to the label, so equal orders stay stable and alphabetical. */
function byOrderThenLabel(a, b) {
	return a.order - b.order || a.label.localeCompare(b.label, "de");
}
function buildNavSections(baseNav, registryNav, pathname) {
	const groups = /* @__PURE__ */ new Map();
	groups.set(START_GROUP, []);
	groups.set(BASE_GROUP, []);
	const adopted = [];
	const system = [];
	for (const item of baseNav) {
		const key = normaliseGroup(item.group ?? "verwaltung");
		if (key === "start" || key === "verwaltung") groups.get(key).push(item);
		else if (key === "system") system.push(item);
		else adopted.push(item);
	}
	for (const entry of registryNav) {
		const key = normaliseGroup(entry.group);
		const item = {
			href: entry.href,
			label: entry.label,
			id: entry.id,
			icon: entry.icon,
			order: entry.order ?? 100,
			permission: entry.permission
		};
		if (key === "system") {
			system.push(item);
			continue;
		}
		const bucket = groups.get(key) ?? [];
		bucket.push(item);
		groups.set(key, bucket);
	}
	for (const item of adopted) groups.get(normaliseGroup(item.group))?.push(item);
	groups.set(SYSTEM_GROUP, system);
	const sections = [];
	for (const [key, items] of groups) {
		if (items.length === 0) continue;
		sections.push({
			key,
			label: key === "start" ? void 0 : groupLabel(key),
			hue: hueForKey(key === "start" ? BASE_GROUP : key),
			items: [...items].sort(byOrderThenLabel).map((item) => ({
				href: item.href,
				label: item.label,
				id: item.id,
				icon: item.icon,
				active: isActivePath(item.href, pathname),
				external: item.external,
				revealFor: item.revealFor,
				permission: item.permission
			}))
		});
	}
	return sections;
}
/** The label of the entry for the current page, if the nav has one. */
function activeLabel(sections) {
	for (const section of sections) for (const item of section.items) if (item.active) return item.label;
}
// \0virtual:frontend-registry
var registry = {
	"order": [
		"time-tracker",
		"support-tickets",
		"contact-tickets",
		"live-chat-cta",
		"website-cms",
		"blog-cms",
		"shop",
		"lexware",
		"customers",
		"billing",
		"tools",
		"messages",
		"projects",
		"documents",
		"cards",
		"analytics",
		"referrals",
		"opensource",
		"ai",
		"freelancer-pool"
	],
	"permissions": [
		{
			"id": "time:read",
			"label": "Zeiten ansehen",
			"group": "time-tracker"
		},
		{
			"id": "time:write",
			"label": "Zeiten erfassen",
			"group": "time-tracker"
		},
		{
			"id": "tickets:read",
			"label": "Tickets ansehen",
			"group": "support-tickets"
		},
		{
			"id": "tickets:write",
			"label": "Tickets erstellen & beantworten",
			"group": "support-tickets"
		},
		{
			"id": "contact:read",
			"label": "Kontaktanfragen ansehen",
			"group": "contact-tickets"
		},
		{
			"id": "contact:write",
			"label": "Kontaktanfragen bearbeiten",
			"group": "contact-tickets"
		},
		{
			"id": "live-chat:read",
			"label": "Live-Chat ansehen",
			"group": "live-chat-cta"
		},
		{
			"id": "live-chat:write",
			"label": "Live-Chat bearbeiten",
			"group": "live-chat-cta"
		},
		{
			"id": "wiki:read",
			"label": "Wiki-Inhalte ansehen",
			"group": "live-chat-cta"
		},
		{
			"id": "wiki:write",
			"label": "Wiki-Inhalte bearbeiten",
			"group": "live-chat-cta"
		},
		{
			"id": "website:read",
			"label": "Website-Inhalte ansehen",
			"group": "website-cms"
		},
		{
			"id": "website:write",
			"label": "Website-Inhalte bearbeiten",
			"group": "website-cms"
		},
		{
			"id": "blog:read",
			"label": "Blog-Beiträge ansehen",
			"group": "blog-cms"
		},
		{
			"id": "blog:write",
			"label": "Blog-Beiträge bearbeiten",
			"group": "blog-cms"
		},
		{
			"id": "newsletter:read",
			"label": "Newsletter und Abonnenten ansehen",
			"group": "blog-cms"
		},
		{
			"id": "newsletter:write",
			"label": "Newsletter versenden, Abonnenten austragen",
			"group": "blog-cms"
		},
		{
			"id": "shop:read",
			"label": "Shop ansehen",
			"group": "shop"
		},
		{
			"id": "shop:write",
			"label": "Produkte und Platzierungen bearbeiten",
			"group": "shop"
		},
		{
			"id": "shop:orders",
			"label": "Bestellungen verwalten",
			"group": "shop"
		},
		{
			"id": "shop:sync",
			"label": "Angebotsabgleich steuern",
			"group": "shop"
		},
		{
			"id": "lexware:read",
			"label": "Lexware / Rechnungen ansehen",
			"group": "lexware"
		},
		{
			"id": "lexware:write",
			"label": "Lexware-Kunden, Kontakte & Rechnungen verwalten",
			"group": "lexware"
		},
		{
			"id": "companies:read",
			"label": "Firmen ansehen",
			"group": "companies"
		},
		{
			"id": "companies:write",
			"label": "Firmen verwalten",
			"group": "companies"
		},
		{
			"id": "billing:read",
			"label": "Rechnungen ansehen",
			"group": "billing"
		},
		{
			"id": "billing:write",
			"label": "Rechnungen erstellen & senden",
			"group": "billing"
		},
		{
			"id": "invoices:read",
			"label": "Eigene Rechnungen ansehen (Portal)",
			"group": "billing"
		},
		{
			"id": "tools:manage",
			"label": "Tools verwalten",
			"group": "tools"
		},
		{
			"id": "messages:read",
			"label": "Nachrichten ansehen",
			"group": "messages"
		},
		{
			"id": "messages:write",
			"label": "Nachrichten schreiben",
			"group": "messages"
		},
		{
			"id": "projects:read",
			"label": "Projekte ansehen",
			"group": "projects"
		},
		{
			"id": "projects:manage",
			"label": "Projekte verwalten (Owner)",
			"group": "projects"
		},
		{
			"id": "documents:read",
			"label": "Dokumente ansehen",
			"group": "documents"
		},
		{
			"id": "documents:write",
			"label": "Dokumente hochladen",
			"group": "documents"
		},
		{
			"id": "cards:read",
			"label": "Visitenkarten ansehen",
			"group": "cards"
		},
		{
			"id": "cards:write",
			"label": "Visitenkarten bearbeiten",
			"group": "cards"
		},
		{
			"id": "analytics:read",
			"label": "Besucher-Statistik ansehen",
			"group": "analytics"
		},
		{
			"id": "referrals:read",
			"label": "Provisionen ansehen",
			"group": "referrals"
		},
		{
			"id": "referrals:manage",
			"label": "Partner und Provisionen verwalten",
			"group": "referrals"
		},
		{
			"id": "referrals:partner",
			"label": "Eigenes Partnerkonto (Portal: Weiterempfehlen)",
			"group": "referrals"
		},
		{
			"id": "opensource:read",
			"label": "Open-Source-Projekte und Spenden ansehen",
			"group": "opensource"
		},
		{
			"id": "opensource:write",
			"label": "Open-Source-Projekte bearbeiten",
			"group": "opensource"
		},
		{
			"id": "ai:tokens",
			"label": "Eigene API-Tokens für KI-Werkzeuge verwalten",
			"group": "ai"
		},
		{
			"id": "freelancer-pool:read",
			"label": "Freelancer-Pool ansehen",
			"group": "freelancer-pool"
		},
		{
			"id": "freelancer-pool:write",
			"label": "Freelancer-Pool bearbeiten",
			"group": "freelancer-pool"
		}
	],
	"nav": [
		{
			"id": "contact-board",
			"label": "Board",
			"href": "/board",
			"icon": "folder-kanban",
			"group": "support",
			"order": 5,
			"permission": "contact:read"
		},
		{
			"id": "tickets",
			"label": "Tickets",
			"href": "/tickets",
			"icon": "life-buoy",
			"group": "support",
			"order": 10,
			"permission": "tickets:read"
		},
		{
			"id": "blog-cms",
			"label": "Blog",
			"href": "/blog",
			"icon": "book-open",
			"group": "content",
			"order": 10,
			"permission": "blog:read"
		},
		{
			"id": "billing",
			"label": "Rechnungen",
			"href": "/rechnungen",
			"icon": "file-text",
			"group": "abrechnung",
			"order": 10,
			"permission": "invoices:read"
		},
		{
			"id": "projects",
			"label": "Projekte",
			"href": "/projects",
			"icon": "folder-kanban",
			"group": "work",
			"order": 10,
			"permission": "projects:read"
		},
		{
			"id": "projects-admin",
			"label": "Projekte verwalten",
			"href": "/admin/projects",
			"icon": "folder-cog",
			"group": "verwaltung",
			"order": 10,
			"permission": "projects:manage"
		},
		{
			"id": "blog-cms-newsletter",
			"label": "Newsletter",
			"href": "/newsletter",
			"icon": "inbox",
			"group": "content",
			"order": 11,
			"permission": "newsletter:read"
		},
		{
			"id": "live-chat",
			"label": "Live-Chat",
			"href": "/live-chat",
			"icon": "message-circle",
			"group": "support",
			"order": 15,
			"permission": "live-chat:read"
		},
		{
			"id": "customers",
			"label": "Firmen",
			"href": "/firmen",
			"icon": "building",
			"group": "verwaltung",
			"order": 15,
			"permission": "companies:read"
		},
		{
			"id": "wiki-content",
			"label": "Wiki",
			"href": "/wiki-inhalte",
			"icon": "book-open",
			"group": "support",
			"order": 16,
			"permission": "wiki:read"
		},
		{
			"id": "time",
			"label": "Zeiterfassung",
			"href": "/time",
			"icon": "clock",
			"group": "work",
			"order": 20,
			"permission": "time:read"
		},
		{
			"id": "contact-tickets",
			"label": "Kontaktanfragen",
			"href": "/kontakt",
			"icon": "inbox",
			"group": "support",
			"order": 20,
			"permission": "contact:read"
		},
		{
			"id": "website-cms",
			"label": "Website",
			"href": "/website",
			"icon": "layout",
			"group": "content",
			"order": 20,
			"permission": "website:read"
		},
		{
			"id": "shop",
			"label": "TDShop",
			"href": "/shop",
			"icon": "shopping-bag",
			"group": "content",
			"order": 20,
			"permission": "shop:read"
		},
		{
			"id": "lexware",
			"label": "Lexware",
			"href": "/lexware",
			"icon": "receipt",
			"group": "abrechnung",
			"order": 20,
			"permission": "lexware:read"
		},
		{
			"id": "messages",
			"label": "Nachrichten",
			"href": "/messages",
			"icon": "message-square",
			"group": "support",
			"order": 20,
			"permission": "messages:read"
		},
		{
			"id": "documents",
			"label": "Dokumente",
			"href": "/documents",
			"icon": "file-text",
			"group": "work",
			"order": 20,
			"permission": "documents:read"
		},
		{
			"id": "analytics",
			"label": "Statistik",
			"href": "/statistik",
			"icon": "chart-line",
			"group": "verwaltung",
			"order": 40,
			"permission": "analytics:read"
		},
		{
			"id": "referrals",
			"label": "Empfehlungen",
			"href": "/empfehlungen",
			"icon": "users",
			"group": "abrechnung",
			"order": 40,
			"permission": "referrals:partner"
		},
		{
			"id": "freelancer-pool",
			"label": "Freelancer-Pool",
			"href": "/freelancer-pool",
			"icon": "users",
			"group": "work",
			"order": 40,
			"permission": "freelancer-pool:read"
		},
		{
			"id": "tools",
			"label": "Tools",
			"href": "/tools-verwaltung",
			"icon": "wrench",
			"group": "tools",
			"order": 50,
			"permission": "tools:manage"
		},
		{
			"id": "cards",
			"label": "Visitenkarten",
			"href": "/visitenkarten",
			"icon": "id-card",
			"group": "content",
			"order": 140,
			"permission": "cards:read"
		},
		{
			"id": "opensource",
			"label": "Open Source",
			"href": "/open-source",
			"icon": "package",
			"group": "content",
			"order": 150,
			"permission": "opensource:read"
		}
	],
	"widgets": [
		{
			"id": "projects-active",
			"title": "Aktive Projekte",
			"island": "@tracht-digital-labs/tds-ext-projects/widgets/Widget.astro",
			"size": "sm",
			"permission": "projects:read",
			"dataEndpoint": "/projects/summary",
			"order": 5
		},
		{
			"id": "time-week",
			"title": "Diese Woche",
			"island": "@tracht-digital-labs/tds-ext-time-tracker/widgets/Week.astro",
			"size": "md",
			"permission": "time:read",
			"dataEndpoint": "/time/summary",
			"order": 10
		},
		{
			"id": "tickets-open",
			"title": "Offene Tickets",
			"island": "@tracht-digital-labs/tds-ext-support-tickets/widgets/Widget.astro",
			"size": "sm",
			"permission": "tickets:read",
			"dataEndpoint": "/tickets/summary",
			"order": 10
		},
		{
			"id": "billing-open",
			"title": "Offene Rechnungen",
			"island": "@tracht-digital-labs/tds-ext-billing/widgets/Widget.astro",
			"size": "sm",
			"permission": "invoices:read",
			"dataEndpoint": "/billing/summary",
			"order": 10
		},
		{
			"id": "live-chat-open",
			"title": "Offene Chats",
			"island": "@tracht-digital-labs/tds-ext-live-chat-cta/widgets/Widget.astro",
			"size": "sm",
			"permission": "live-chat:read",
			"dataEndpoint": "/live-chat-cta/summary",
			"order": 15
		},
		{
			"id": "customers-count",
			"title": "Firmen",
			"island": "@tracht-digital-labs/tds-ext-customers/widgets/Widget.astro",
			"size": "sm",
			"permission": "companies:read",
			"dataEndpoint": "/companies/summary",
			"order": 15
		},
		{
			"id": "analytics-visits",
			"title": "Besuche (7 Tage)",
			"island": "@tracht-digital-labs/tds-ext-analytics/widgets/Widget.astro",
			"size": "md",
			"permission": "analytics:read",
			"dataEndpoint": "/analytics/summary",
			"order": 15
		},
		{
			"id": "contact-new",
			"title": "Neue Anfragen",
			"island": "@tracht-digital-labs/tds-ext-contact-tickets/widgets/Widget.astro",
			"size": "sm",
			"permission": "contact:read",
			"dataEndpoint": "/contact/summary",
			"order": 20
		},
		{
			"id": "lexware-invoices",
			"title": "Lexware-Rechnungen",
			"island": "@tracht-digital-labs/tds-ext-lexware/widgets/Widget.astro",
			"size": "sm",
			"permission": "lexware:read",
			"dataEndpoint": "/lexware/summary",
			"order": 20
		},
		{
			"id": "messages-unread",
			"title": "Neue Nachrichten",
			"island": "@tracht-digital-labs/tds-ext-messages/widgets/Widget.astro",
			"size": "sm",
			"permission": "messages:read",
			"dataEndpoint": "/messages/summary",
			"order": 20
		},
		{
			"id": "website-cms-sites",
			"title": "Websites",
			"island": "@tracht-digital-labs/tds-ext-website-cms/widgets/Widget.astro",
			"size": "sm",
			"permission": "website:read",
			"dataEndpoint": "/cms/summary",
			"order": 30
		},
		{
			"id": "documents-count",
			"title": "Dokumente",
			"island": "@tracht-digital-labs/tds-ext-documents/widgets/Widget.astro",
			"size": "sm",
			"permission": "documents:read",
			"dataEndpoint": "/documents/summary",
			"order": 30
		},
		{
			"id": "blog-cms-posts",
			"title": "Blog-Beiträge",
			"island": "@tracht-digital-labs/tds-ext-blog-cms/widgets/Widget.astro",
			"size": "sm",
			"permission": "blog:read",
			"dataEndpoint": "/blog/summary",
			"order": 40
		},
		{
			"id": "freelancer-pool-new",
			"title": "Neue Freelancer",
			"island": "@tracht-digital-labs/tds-ext-freelancer-pool/widgets/Widget.astro",
			"size": "sm",
			"permission": "freelancer-pool:read",
			"dataEndpoint": "/freelancer-pool/summary",
			"order": 40
		},
		{
			"id": "shop-summary",
			"title": "TDShop",
			"island": "@tracht-digital-labs/tds-ext-shop/widgets/Widget.astro",
			"size": "sm",
			"permission": "shop:read",
			"dataEndpoint": "/shop/summary",
			"order": 45
		},
		{
			"id": "shop-sync",
			"title": "Angebotsabgleich",
			"island": "@tracht-digital-labs/tds-ext-shop/widgets/SyncWidget.astro",
			"size": "sm",
			"permission": "shop:sync",
			"dataEndpoint": "/shop/sync/status",
			"order": 46
		},
		{
			"id": "tools-status",
			"title": "Tools",
			"island": "@tracht-digital-labs/tds-ext-tools/widgets/Widget.astro",
			"size": "sm",
			"permission": "tools:manage",
			"dataEndpoint": "/tools/summary",
			"order": 50
		},
		{
			"id": "shop-picks",
			"title": "Empfehlungen",
			"island": "@tracht-digital-labs/tds-ext-shop/widgets/PicksWidget.astro",
			"size": "md",
			"order": 90
		},
		{
			"id": "cards-widget",
			"title": "Visitenkarten",
			"island": "@tracht-digital-labs/tds-ext-cards/widgets/Widget.astro",
			"size": "sm",
			"permission": "cards:read",
			"dataEndpoint": "/cards/summary",
			"order": 140
		},
		{
			"id": "opensource-widget",
			"title": "Spenden",
			"island": "@tracht-digital-labs/tds-ext-opensource/widgets/Widget.astro",
			"size": "sm",
			"permission": "opensource:read",
			"dataEndpoint": "/opensource/summary",
			"order": 150
		}
	],
	"settings": [
		{
			"id": "billing",
			"label": "Stripe / Rechnungen",
			"island": "@tracht-digital-labs/tds-ext-billing/islands/Settings.astro",
			"order": 10
		},
		{
			"id": "lexware",
			"label": "Lexware",
			"island": "@tracht-digital-labs/tds-ext-lexware/islands/Settings.astro",
			"order": 20
		},
		{
			"id": "support-tickets",
			"label": "Support-Tickets",
			"island": "@tracht-digital-labs/tds-ext-support-tickets/islands/Settings.astro",
			"order": 30
		},
		{
			"id": "live-chat-cta",
			"label": "Live-Chat",
			"island": "@tracht-digital-labs/tds-ext-live-chat-cta/islands/Settings.astro",
			"order": 40
		},
		{
			"id": "website-cms",
			"label": "Website",
			"island": "@tracht-digital-labs/tds-ext-website-cms/islands/Settings.astro",
			"order": 40
		},
		{
			"id": "blog-cms",
			"label": "Blog",
			"island": "@tracht-digital-labs/tds-ext-blog-cms/islands/Settings.astro",
			"order": 50
		},
		{
			"id": "tools",
			"label": "Tools / AdSense",
			"island": "@tracht-digital-labs/tds-ext-tools/islands/Settings.astro",
			"order": 50
		},
		{
			"id": "shop",
			"label": "TDShop",
			"island": "@tracht-digital-labs/tds-ext-shop/islands/Settings.astro",
			"order": 55
		},
		{
			"id": "analytics",
			"label": "Besucher-Statistik",
			"island": "@tracht-digital-labs/tds-ext-analytics/islands/Settings.astro",
			"order": 60
		},
		{
			"id": "referrals",
			"label": "Empfehlungsprogramm",
			"island": "@tracht-digital-labs/tds-ext-referrals/islands/Settings.astro",
			"order": 60
		},
		{
			"id": "cards",
			"label": "Visitenkarten",
			"island": "@tracht-digital-labs/tds-ext-cards/islands/Settings.astro",
			"order": 140
		},
		{
			"id": "opensource",
			"label": "Open-Source-Seiten",
			"island": "@tracht-digital-labs/tds-ext-opensource/islands/Settings.astro",
			"order": 150
		},
		{
			"id": "ai",
			"label": "KI-Zugänge",
			"island": "@tracht-digital-labs/tds-ext-ai/islands/Settings.astro",
			"permission": "ai:tokens",
			"order": 160
		}
	],
	"routes": [
		{
			"pattern": "/time",
			"entrypoint": "@tracht-digital-labs/tds-ext-time-tracker/pages/Index.astro",
			"permission": "time:read"
		},
		{
			"pattern": "/tickets",
			"entrypoint": "@tracht-digital-labs/tds-ext-support-tickets/pages/Index.astro",
			"permission": "tickets:read"
		},
		{
			"pattern": "/board",
			"entrypoint": "@tracht-digital-labs/tds-ext-contact-tickets/pages/Board.astro",
			"permission": "contact:read"
		},
		{
			"pattern": "/kontakt",
			"entrypoint": "@tracht-digital-labs/tds-ext-contact-tickets/pages/Index.astro",
			"permission": "contact:read"
		},
		{
			"pattern": "/live-chat",
			"entrypoint": "@tracht-digital-labs/tds-ext-live-chat-cta/pages/Index.astro",
			"permission": "live-chat:read"
		},
		{
			"pattern": "/wiki-inhalte",
			"entrypoint": "@tracht-digital-labs/tds-ext-live-chat-cta/pages/WikiContent.astro",
			"permission": "wiki:read"
		},
		{
			"pattern": "/website",
			"entrypoint": "@tracht-digital-labs/tds-ext-website-cms/pages/Index.astro",
			"permission": "website:read"
		},
		{
			"pattern": "/blog",
			"entrypoint": "@tracht-digital-labs/tds-ext-blog-cms/pages/Index.astro",
			"permission": "blog:read"
		},
		{
			"pattern": "/newsletter",
			"entrypoint": "@tracht-digital-labs/tds-ext-blog-cms/pages/Newsletter.astro",
			"permission": "newsletter:read"
		},
		{
			"pattern": "/shop",
			"entrypoint": "@tracht-digital-labs/tds-ext-shop/pages/Index.astro",
			"permission": "shop:read"
		},
		{
			"pattern": "/shop/platzierungen",
			"entrypoint": "@tracht-digital-labs/tds-ext-shop/pages/Placements.astro",
			"permission": "shop:write"
		},
		{
			"pattern": "/shop/links",
			"entrypoint": "@tracht-digital-labs/tds-ext-shop/pages/Links.astro",
			"permission": "shop:read"
		},
		{
			"pattern": "/shop/bestellungen",
			"entrypoint": "@tracht-digital-labs/tds-ext-shop/pages/Orders.astro",
			"permission": "shop:orders"
		},
		{
			"pattern": "/lexware",
			"entrypoint": "@tracht-digital-labs/tds-ext-lexware/pages/Index.astro",
			"permission": "lexware:read"
		},
		{
			"pattern": "/firmen",
			"entrypoint": "@tracht-digital-labs/tds-ext-customers/pages/Index.astro",
			"permission": "companies:read"
		},
		{
			"pattern": "/rechnungen",
			"entrypoint": "@tracht-digital-labs/tds-ext-billing/pages/Index.astro",
			"permission": "invoices:read"
		},
		{
			"pattern": "/tools-verwaltung",
			"entrypoint": "@tracht-digital-labs/tds-ext-tools/pages/Index.astro",
			"permission": "tools:manage"
		},
		{
			"pattern": "/messages",
			"entrypoint": "@tracht-digital-labs/tds-ext-messages/pages/Index.astro",
			"permission": "messages:read"
		},
		{
			"pattern": "/projects",
			"entrypoint": "@tracht-digital-labs/tds-ext-projects/pages/Index.astro",
			"permission": "projects:read"
		},
		{
			"pattern": "/admin/projects",
			"entrypoint": "@tracht-digital-labs/tds-ext-projects/pages/AdminIndex.astro",
			"permission": "projects:manage"
		},
		{
			"pattern": "/documents",
			"entrypoint": "@tracht-digital-labs/tds-ext-documents/pages/Index.astro",
			"permission": "documents:read"
		},
		{
			"pattern": "/visitenkarten",
			"entrypoint": "@tracht-digital-labs/tds-ext-cards/pages/Index.astro",
			"permission": "cards:read"
		},
		{
			"pattern": "/statistik",
			"entrypoint": "@tracht-digital-labs/tds-ext-analytics/pages/Index.astro",
			"permission": "analytics:read"
		},
		{
			"pattern": "/empfehlungen",
			"entrypoint": "@tracht-digital-labs/tds-ext-referrals/pages/Index.astro",
			"permission": "referrals:partner"
		},
		{
			"pattern": "/open-source",
			"entrypoint": "@tracht-digital-labs/tds-ext-opensource/pages/Index.astro",
			"permission": "opensource:read"
		},
		{
			"pattern": "/freelancer-pool",
			"entrypoint": "@tracht-digital-labs/tds-ext-freelancer-pool/pages/Index.astro",
			"permission": "freelancer-pool:read"
		}
	],
	"i18n": {
		"de": {
			"time.title": "Zeiterfassung",
			"time.week": "Diese Woche",
			"tickets.title": "Support-Tickets",
			"tickets.open": "Offene Tickets",
			"contact.title": "Kontaktanfragen",
			"contact.new": "Neue Anfragen",
			"contact.board": "Board",
			"live-chat.title": "Live-Chat",
			"live-chat.chats": "Chats",
			"live-chat.faq": "FAQ",
			"live-chat.docs": "Handbücher",
			"wiki-content.title": "Wiki",
			"website.title": "Website",
			"website.sites": "Websites",
			"blog.title": "Blog",
			"blog.posts": "Beiträge",
			"shop.title": "TDShop",
			"shop.products": "Produkte",
			"shop.placements": "Platzierungen",
			"shop.orders": "Bestellungen",
			"shop.sync": "Angebotsabgleich",
			"shop.picks": "Empfehlungen",
			"lexware.title": "Lexware",
			"lexware.customers": "Kunden",
			"lexware.time": "Zeit zuordnen",
			"lexware.contacts": "Kontakte",
			"lexware.invoices": "Rechnungen",
			"companies.title": "Firmen",
			"billing.title": "Rechnungen",
			"tools.title": "Tools",
			"messages.title": "Nachrichten",
			"messages.unread": "Neue Nachrichten",
			"projects.title": "Projekte",
			"projects.active": "Aktive Projekte",
			"documents.title": "Dokumente",
			"documents.count": "Dokumente",
			"cards.title": "Visitenkarten",
			"cards.empty": "Noch keine Visitenkarte angelegt.",
			"analytics.title": "Besucher-Statistik",
			"referrals.title": "Empfehlungen",
			"opensource.title": "Open Source",
			"opensource.empty": "Noch kein Projekt angelegt.",
			"ai.title": "KI-Zugänge",
			"freelancer-pool.title": "Freelancer-Pool",
			"freelancer-pool.new": "Neue Freelancer"
		},
		"en": {
			"time.title": "Time tracking",
			"time.week": "This week",
			"tickets.title": "Support tickets",
			"tickets.open": "Open tickets",
			"contact.title": "Contact requests",
			"contact.new": "New requests",
			"contact.board": "Board",
			"live-chat.title": "Live chat",
			"live-chat.chats": "Chats",
			"live-chat.faq": "FAQ",
			"live-chat.docs": "Handbooks",
			"wiki-content.title": "Wiki content",
			"website.title": "Website CMS",
			"website.sites": "Websites",
			"blog.title": "Blog CMS",
			"blog.posts": "Posts",
			"shop.title": "TDShop",
			"shop.products": "Products",
			"shop.placements": "Placements",
			"shop.orders": "Orders",
			"shop.sync": "Offer sync",
			"shop.picks": "Recommendations",
			"lexware.title": "Lexware",
			"lexware.customers": "Customers",
			"lexware.time": "Assign time",
			"lexware.contacts": "Contacts",
			"lexware.invoices": "Invoices",
			"companies.title": "Companies",
			"billing.title": "Invoices",
			"tools.title": "Tools",
			"messages.title": "Messages",
			"messages.unread": "Unread messages",
			"projects.title": "Projects",
			"projects.active": "Active projects",
			"documents.title": "Documents",
			"documents.count": "Documents",
			"cards.title": "Business cards",
			"cards.empty": "No business card yet.",
			"analytics.title": "Visitor statistics",
			"referrals.title": "Referrals",
			"opensource.title": "Open source",
			"opensource.empty": "No project yet.",
			"ai.title": "AI access",
			"freelancer-pool.title": "Freelancer pool",
			"freelancer-pool.new": "New freelancers"
		}
	}
};
// node_modules/@tracht-digital-labs/tds-core-frontend/src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, description = "Internes Panel: Tracht Digital Solutions.", lang = "de", bare = false } = Astro.props;
	const navSections = buildNavSections(baseNav(FRONTEND_TARGET), registry.nav, Astro.url.pathname);
	const quickNav = quickEntries(navSections, settingsSections(registry.settings));
	const pageLabel = activeLabel(navSections) ?? title.split(/\s[—–|]\s/)[0];
	const pageSwap = {
		old: {
			name: "astroFadeOut",
			duration: "var(--tds-dur-fast)",
			easing: "var(--tds-ease-out)",
			fillMode: "both"
		},
		new: {
			name: "astroFadeIn",
			duration: "var(--tds-dur-base)",
			easing: "var(--tds-ease-out)",
			fillMode: "both"
		}
	};
	const mainTransition = {
		forwards: pageSwap,
		backwards: pageSwap
	};
	return renderTemplate`<!-- data-surface selects the geometry layer from tds-shared's design library
     (surfaces/panel.css): the 8px product-UI geometry, 0.75rem chips and,
     since 0.15.0, a soft resting elevation.

     data-frontend selects the ACCENT within that layer, and is the only
     styling value FRONTEND_TARGET is allowed to drive: management reads the
     brand navy, the customer portal reads teal, so a user with both open
     knows at a glance which surface they are on. Everything else about the
     two products stays identical, one shell, one component set, one
     geometry. The accent is a single token block in surfaces/panel.css
     ([data-surface="panel"][data-frontend="customer"]); no component
     anywhere branches on the target. --><html${addAttribute(lang, "lang")} data-surface="panel"${addAttribute(FRONTEND_TARGET, "data-frontend")}><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description"${addAttribute(description, "content")}><meta name="robots" content="noindex,nofollow"><meta name="tds-api-base"${addAttribute(API_BASE, "content")}><script>${unescapeHTML(themeBootstrapScript)}<\/script>${!bare && renderTemplate`<script>${unescapeHTML(splashScript)}<\/script>`}<script>${unescapeHTML(errorBounceScript)}<\/script><script>${unescapeHTML(offscreenAnimationScript)}<\/script><link rel="preconnect" href="https://api.tracht-digital.de" crossorigin><title>${title}</title>${renderComponent($$result, "ClientRouter", $$ClientRouter, {})}${!bare && renderTemplate`${renderComponent($$result, "AuthGate", $$AuthGate, {})}`}${renderHead($$result)}</head><body>${bare ? renderTemplate`${renderSlot($$result, $$slots["default"])}` : renderTemplate`<div class="flex flex-col lg:flex-row min-h-dvh">${renderComponent($$result, "MobileTopBar", $$MobileTopBar, { "pageLabel": pageLabel })}${renderComponent($$result, "SidebarRail", $$SidebarRail, { "navSections": navSections })}${renderComponent($$result, "NavDrawer", $$NavDrawer, { "navSections": navSections })}<!-- The rail's neighbour is a COLUMN, not the page itself: the top
               bar has to sit above the canvas and stick while it scrolls.
               \`min-w-0\` on the column is what keeps a wide table inside it
               from pushing the whole layout out: \`body { overflow-x: hidden }\`
               would then clip it silently rather than scrolling it. --><div class="flex flex-col min-w-0 flex-1"><header class="panel-topbar hidden lg:flex"><button type="button" class="btn btn-ghost quick-nav-trigger" data-quick-nav-open aria-haspopup="dialog" aria-expanded="false" aria-keyshortcuts="Control+K Meta+K">${renderComponent($$result, "Icon", $$Icon, { "name": "search" })}<span>Suchen …</span><kbd class="quick-nav-trigger__kbd" aria-hidden="true">Strg K</kbd></button>${renderComponent($$result, "ThemeToggle", ThemeToggle, {
		"client:idle": true,
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/components",
		"client:component-export": "ThemeToggle"
	})}${renderComponent($$result, "UserMenu", UserMenu, {
		"client:idle": true,
		"client:component-hydration": "idle",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/UserMenu.tsx",
		"client:component-export": "default"
	})}</header><main${addAttribute(renderTransition($$result, "o5fdwv3y", mainTransition, "tds-main"), "data-astro-transition-scope")} id="main" class="panel-main min-w-0 flex-1 p-4 sm:p-6 lg:px-10 lg:py-8"><div class="mx-auto w-full max-w-[90rem]">${renderTemplate`${renderComponent($$result, "SetupBanner", null, {
		"client:only": "react",
		"client:component-hydration": "only",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SetupBanner.tsx",
		"client:component-export": "default"
	})}`}${renderSlot($$result, $$slots["default"])}</div></main></div>${renderComponent($$result, "QuickNav", QuickNav, {
		"client:idle": true,
		"entries": quickNav,
		"client:component-hydration": "idle",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/QuickNav.tsx",
		"client:component-export": "default"
	})}</div>${renderScript($$result, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}${renderScript($$result, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/layouts/Layout.astro?astro&type=script&index=1&lang.ts")}`}<div data-astro-transition-persist="tds-nav-progress" id="tds-nav-progress" class="tds-nav-progress" data-state="idle" aria-hidden="true"></div>${renderComponent($$result, "ToastHost", ToastHost, {
		"client:idle": true,
		"lang": lang,
		"data-astro-transition-persist": "tds-toast-host",
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/components",
		"client:component-export": "ToastHost"
	})}${renderComponent($$result, "CookieNotice", CookieNotice, {
		"client:idle": true,
		"variant": "panel",
		"data-astro-transition-persist": "tds-cookie-notice",
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/components",
		"client:component-export": "CookieNotice"
	})}${!bare && renderTemplate`${renderComponent($$result, "LiveChatCta", LiveChatCta, {
		"client:idle": true,
		"frontend": "admin",
		"lang": lang,
		"data-astro-transition-persist": "tds-live-chat",
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/components",
		"client:component-export": "LiveChatCta"
	})}`}</body></html>`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/layouts/Layout.astro", "self");
export { createComponent as $, Avatar as A, applyThemePreference as B, Skeleton as C, SummaryMetric as D, StatusChip as E, sendJson as F, formatDate as G, centsToEuroInput as H, listItem as I, parseDate as J, formatDateTime as K, presence as L, apiUrl as M, describeFailure as N, TabPanel as O, describeFailureFrom as P, renderScript as Q, spring as R, Segmented as S, Spinner as T, formatBytes as U, readThemePreference as V, formatCents as W, toast as X, parseEuros as Y, resolveChipVariant as Z, LOGIN_URL as _, groupSections as a, FormAlert as b, getActiveCompany as c, CUSTOMER_API_URL as d, fetchMe as f, FRONTEND_TARGET as g, membershipIds as h, BASE_SETTINGS as i, apiFetch as j, Tabs as k, API_BASE as l, invalidateMe as m, hueForKey as n, sectionReveal as o, frontendFetch as p, formatIsoDay as q, widgetIcon as r, settingsSections as s, $$Layout as t, AUTH_API_URL as u, $$Icon as v, SkeletonText as w, ProductCard as x, ConfirmDialog as y, transitions as z };
