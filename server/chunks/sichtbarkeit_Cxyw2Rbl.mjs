import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { $ as createComponent, N as describeFailure, T as Spinner, X as toast, b as FormAlert, l as API_BASE, p as frontendFetch, t as $$Layout } from "./Layout_BXCyjUSg.mjs";
import { useCallback, useEffect, useMemo, useState } from "react";
import { c as showTime } from "./schedule_DNF5eoyS.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SeoOverview.tsx
var ENDPOINT = `${API_BASE}/admin/seo`;
var AREAS = [
	[
		"seo",
		"SEO",
		"gefunden werden in Suchmaschinen"
	],
	[
		"geo",
		"GEO",
		"als Quelle dienen in KI-Antworten"
	],
	[
		"aeo",
		"AEO",
		"Fragen direkt beantworten"
	]
];
var AREA_LABEL = {
	seo: "SEO",
	geo: "GEO",
	aeo: "AEO"
};
var LEVEL_LABEL = {
	error: "Fehler",
	warn: "Verbessern",
	hint: "Tipp"
};
var LEVEL_BADGE = {
	error: "status-pill status-pill--danger",
	warn: "status-pill status-pill--warning",
	hint: "status-pill status-pill--muted"
};
var SHOWN = 30;
var average = (pages, area) => {
	const scores = pages.flatMap((p) => p.scores ? [p.scores[area]] : []);
	return scores.length === 0 ? null : Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
};
var worst = (p) => p.scores ? p.scores.seo + p.scores.geo + p.scores.aeo : 301;
/**
* *Sichtbarkeit*: how well search engines (SEO), AI answers (GEO) and answer
* boxes (AEO) can use the public pages. The backend checks and reports by
* itself; this page shows the result and what to improve.
*/
function SeoOverview() {
	const [data, setData] = useState(null);
	const [error, setError] = useState(null);
	const [origin, setOrigin] = useState("");
	const [area, setArea] = useState("");
	const [query, setQuery] = useState("");
	const [limit, setLimit] = useState(SHOWN);
	const [settings, setSettings] = useState(false);
	const load = useCallback(async () => {
		const res = await frontendFetch(ENDPOINT).catch(() => null);
		if (!res?.ok) {
			setError(describeFailure(res, "Sichtbarkeit konnte nicht geladen werden", { adminOnly: true }));
			return;
		}
		setData(await res.json());
	}, []);
	useEffect(() => void load(), [load]);
	const found = useMemo(() => {
		const q = query.trim().toLowerCase();
		return (data?.pages ?? []).filter((p) => (origin === "" || p.origin === origin) && (q === "" || `${p.title} ${p.url}`.toLowerCase().includes(q))).map((p) => area === "" ? p : {
			...p,
			issues: p.issues.filter((i) => i.area === area)
		}).filter((p) => area === "" || p.issues.length > 0).sort((a, b) => area === "" ? worst(a) - worst(b) : (a.scores?.[area] ?? 101) - (b.scores?.[area] ?? 101));
	}, [
		data,
		origin,
		area,
		query
	]);
	if (error) return /* @__PURE__ */ jsx(FormAlert, { message: error });
	if (!data) return /* @__PURE__ */ jsx(Spinner, {});
	const name = (o) => data.sites.find((s) => s.origin === o)?.name ?? o;
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar justify-end",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					"aria-expanded": settings,
					onClick: () => setSettings((s) => !s),
					children: "Websites verwalten"
				})
			}),
			settings ? /* @__PURE__ */ jsx(Sites, {
				sites: data.sites,
				onClose: () => setSettings(false),
				onSaved: load
			}) : null,
			/* @__PURE__ */ jsx("ul", {
				className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
				children: data.sites.map((site) => {
					const pages = data.pages.filter((p) => p.origin === site.origin);
					const open = pages.filter((p) => p.checkedAt === null).length;
					return /* @__PURE__ */ jsxs("li", {
						className: "tds-card tds-stack",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
								className: "font-semibold",
								children: site.name
							}), /* @__PURE__ */ jsx("p", {
								className: "marginalia break-all",
								children: site.origin.replace("https://", "")
							})] }),
							/* @__PURE__ */ jsx("dl", {
								className: "grid grid-cols-3 gap-2",
								children: AREAS.map(([key, label, meaning]) => /* @__PURE__ */ jsxs("div", {
									title: meaning,
									children: [/* @__PURE__ */ jsx("dt", {
										className: "marginalia",
										children: label
									}), /* @__PURE__ */ jsx("dd", {
										className: "text-2xl font-semibold",
										children: average(pages, key) ?? "–"
									})]
								}, key))
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "marginalia",
								children: [
									site.readAt === null ? "Noch nicht geprüft." : `${pages.length === 1 ? "1 Seite" : `${pages.length} Seiten`}${open > 0 ? `, ${open} noch ungeprüft` : ""}.`,
									" ",
									site.indexnowKey === "" ? "Änderungen werden nicht an Suchmaschinen gemeldet." : site.submittedAt === null ? "Änderungen werden automatisch gemeldet, bisher gab es keine." : `Zuletzt an Suchmaschinen gemeldet: ${showTime(site.submittedAt)}.`
								]
							}),
							site.submitError ? /* @__PURE__ */ jsxs("p", {
								className: "text-sm",
								style: { color: "var(--color-danger)" },
								children: ["Meldung fehlgeschlagen: ", site.submitError]
							}) : null,
							/* @__PURE__ */ jsx(Issues, { issues: site.issues })
						]
					}, site.origin);
				})
			}),
			data.sites.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Noch keine Website eingetragen."
			}) : null,
			/* @__PURE__ */ jsx("h2", {
				className: "text-lg font-semibold",
				children: "Seiten"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [AREAS.map(([, label, meaning]) => `${label}: ${meaning}`).join(" · "), ". 100 ist der beste Wert, die schwächsten Seiten stehen oben."]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Suche"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "search",
							value: query,
							placeholder: "Titel oder Adresse",
							onChange: (e) => setQuery(e.target.value)
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Website"
						}), /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: origin,
							onChange: (e) => setOrigin(e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "Alle"
							}), data.sites.map((s) => /* @__PURE__ */ jsx("option", {
								value: s.origin,
								children: s.name
							}, s.origin))]
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Hinweise"
						}), /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: area,
							onChange: (e) => setArea(e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "Alle Seiten"
							}), AREAS.map(([key, label]) => /* @__PURE__ */ jsxs("option", {
								value: key,
								children: [
									"Nur mit ",
									label,
									"-Hinweisen"
								]
							}, key))]
						})]
					})
				]
			}),
			found.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Keine Seite passt dazu."
			}) : null,
			/* @__PURE__ */ jsx("ul", {
				className: "tds-list",
				children: found.slice(0, limit).map((page) => /* @__PURE__ */ jsx(PageRow, {
					page,
					site: name(page.origin),
					onChecked: load
				}, page.id))
			}),
			found.length > limit ? /* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "btn btn-ghost self-center",
				onClick: () => setLimit((l) => l + SHOWN),
				children: [
					"Weitere anzeigen (",
					found.length - limit,
					")"
				]
			}) : null
		]
	});
}
function Issues({ issues }) {
	if (issues.length === 0) return null;
	return /* @__PURE__ */ jsx("ul", {
		className: "tds-stack",
		children: issues.map((issue) => /* @__PURE__ */ jsxs("li", {
			className: "text-sm",
			children: [
				/* @__PURE__ */ jsxs("span", {
					className: LEVEL_BADGE[issue.level],
					children: [
						AREA_LABEL[issue.area],
						": ",
						LEVEL_LABEL[issue.level]
					]
				}),
				" ",
				issue.text
			]
		}, issue.area + issue.text))
	});
}
function PageRow({ page, site, onChecked }) {
	const [busy, setBusy] = useState(false);
	const title = page.title || page.url.replace("https://", "");
	const check = async () => {
		setBusy(true);
		const res = await frontendFetch(`${ENDPOINT}/pages/${page.id}/check`, { method: "POST" }).catch(() => null);
		if (res?.ok) toast.success("Seite geprüft.");
		else toast.danger(describeFailure(res, "Prüfung fehlgeschlagen", { adminOnly: true }));
		await onChecked();
		setBusy(false);
	};
	return /* @__PURE__ */ jsxs("li", {
		className: "tds-list__row flex-wrap",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "min-w-0 flex-1 basis-72",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "font-semibold break-words",
					children: title
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "marginalia break-all",
					children: [
						site,
						" · ",
						new URL(page.url).pathname
					]
				}),
				page.scores ? /* @__PURE__ */ jsx("p", {
					className: "marginalia",
					children: AREAS.map(([key, label]) => `${label} ${page.scores[key]}`).join(" · ")
				}) : /* @__PURE__ */ jsx("p", {
					className: "marginalia",
					children: "Noch nicht geprüft."
				}),
				page.issues.length > 0 ? /* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: page.issues.length === 1 ? "1 Hinweis" : `${page.issues.length} Hinweise` }), /* @__PURE__ */ jsx(Issues, { issues: page.issues })] }) : null
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "tds-toolbar ml-auto",
			children: [/* @__PURE__ */ jsx("a", {
				className: "btn btn-ghost",
				href: page.url,
				target: "_blank",
				rel: "noopener",
				"aria-label": `${title}: Ansehen (neuer Tab)`,
				children: "Ansehen"
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-ghost",
				"aria-label": `${title}: Jetzt prüfen`,
				disabled: busy,
				onClick: () => void check(),
				children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Jetzt prüfen"
			})]
		})]
	});
}
function Sites({ sites, onClose, onSaved }) {
	const [drafts, setDrafts] = useState(() => sites.map(({ origin, name, indexnowKey }) => ({
		origin,
		name,
		indexnowKey
	})));
	const [error, setError] = useState(null);
	const [busy, setBusy] = useState(false);
	const set = (i, patch) => setDrafts((d) => d.map((s, j) => i === j ? {
		...s,
		...patch
	} : s));
	const save = async () => {
		setBusy(true);
		const res = await frontendFetch(`${ENDPOINT}/sites`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ sites: drafts })
		}).catch(() => null);
		setBusy(false);
		if (!res?.ok) {
			const said = await res?.json().catch(() => null);
			setError(res?.status === 422 && said?.error ? said.error : describeFailure(res, "Nicht gespeichert", { adminOnly: true }));
			return;
		}
		toast.success("Websites gespeichert.");
		await onSaved();
		onClose();
	};
	return /* @__PURE__ */ jsxs("form", {
		className: "tds-card tds-stack",
		"aria-label": "Websites verwalten",
		onSubmit: (e) => {
			e.preventDefault();
			save();
		},
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Mit einem IndexNow-Schlüssel meldet das Backend neue und geänderte Seiten automatisch an Bing und weitere Suchmaschinen. Der Schlüssel ist nicht geheim, er liegt als Textdatei auf der Website."
			}),
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			drafts.map((site, i) => /* @__PURE__ */ jsxs("fieldset", {
				className: "grid gap-4 md:grid-cols-[1fr_2fr_2fr_auto] items-end",
				children: [
					/* @__PURE__ */ jsxs("legend", {
						className: "sr-only",
						children: ["Website ", i + 1]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Name"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							required: true,
							maxLength: 100,
							value: site.name,
							onChange: (e) => set(i, { name: e.target.value })
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Adresse"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "url",
							required: true,
							placeholder: "https://",
							value: site.origin,
							onChange: (e) => set(i, { origin: e.target.value })
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "IndexNow-Schlüssel (optional)"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							spellCheck: false,
							value: site.indexnowKey,
							onChange: (e) => set(i, { indexnowKey: e.target.value })
						})]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-danger",
						"aria-label": `${site.name || "Website"} entfernen`,
						onClick: () => setDrafts((d) => d.filter((_, j) => j !== i)),
						children: "Entfernen"
					})
				]
			}, i)),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar justify-end",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost mr-auto",
						onClick: () => setDrafts((d) => [...d, {
							origin: "",
							name: "",
							indexnowKey: ""
						}]),
						children: "Website hinzufügen"
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost",
						onClick: onClose,
						children: "Abbrechen"
					}),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						className: "btn btn-primary",
						disabled: busy,
						children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
					})
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/sichtbarkeit.astro
var sichtbarkeit_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Sichtbarkeit,
	file: () => $$file,
	url: () => $$url
});
var $$Sichtbarkeit = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Sichtbarkeit" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><div><p class="tds-page__eyebrow">Content</p><h1 class="tds-page__title">Sichtbarkeit</h1><p class="tds-page__lede">Das Backend prüft die öffentlichen Seiten jeden Tag für Suchmaschinen, KI-Antworten und direkte Antworten.</p></div></div>${renderComponent($$result, "SeoOverview", SeoOverview, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SeoOverview.tsx",
		"client:component-export": "default"
	})}</section>` })}`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/sichtbarkeit.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/sichtbarkeit.astro";
var $$url = "/sichtbarkeit";
// \0virtual:astro:page:node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/sichtbarkeit@_@astro
var page = () => sichtbarkeit_exports;
export { page };
