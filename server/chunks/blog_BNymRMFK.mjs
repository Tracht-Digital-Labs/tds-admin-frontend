import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { C as Spinner, J as toast, N as sendJson, Z as createComponent, k as apiFetch, t as $$Layout, v as ConfirmDialog } from "./Layout_30n3Js0D.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useEffect, useMemo, useState } from "react";
import { a as Presence, n as AnimatedList, o as TabIndicator, r as Collapse, t as AnimatedItem } from "./chunk-VY4YAQC3_DZdCEdPE.mjs";
import { n as staleClass, r as useCachedJson, t as invalidate } from "./data_BMmqtX6m.mjs";
import { t as renderMarkdown } from "./markdown_DOuBPbi2.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/schedule.ts
/**
* Scheduled posts in the editor.
*
* `published_at` is Berlin wall-clock time without an offset
* (`YYYY-MM-DD HH:MM:SS`): the API pins PHP and MySQL to Europe/Berlin
* (tds-core-frontend-api `Support\TimeZone`). The editor therefore reads and
* writes that clock directly and compares against "now in Berlin", never
* against the browser's own zone, so a laptop abroad sees the same schedule.
*/
var ZONE = "Europe/Berlin";
/** `2026-12-11 21:30:00` for the current moment in Berlin. */
function berlinNow(at = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("sv-SE", {
		timeZone: ZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23"
	}).format(at).replace("T", " ");
}
/** Stored value → `<input type="datetime-local">` value (`YYYY-MM-DDTHH:MM`), or "". */
function toLocalInput(stored) {
	const m = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})/.exec(stored ?? "");
	return m ? `${m[1]}T${m[2]}` : "";
}
/** A published post whose date lies ahead: hidden on the site until then. */
function isScheduled(post, now = berlinNow()) {
	if (post.draft || !post.published_at) return false;
	return post.published_at.replace("T", " ").slice(0, 16) > now.slice(0, 16);
}
/** `12.12.2026, 09:00` for a stored or input value. */
function formatSchedule(value) {
	const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(value);
	return m ? `${m[3]}.${m[2]}.${m[1]}, ${m[4]}:${m[5]}` : value;
}
var ANSWER_MAX = 1e3;
var PRODUCT_SLUG = /^[a-z0-9](?:[a-z0-9-]{0,98}[a-z0-9])?$/;
/** The FAQ as the API reads it: trimmed, blank pairs left out. */
function cleanFaq(faq) {
	return faq.map((f) => ({
		question: f.question.trim(),
		answer: f.answer.trim()
	})).filter((f) => f.question !== "" || f.answer !== "");
}
/** What keeps the answer blocks from saving, in the panel's words; null when they can be saved. */
function answerProblem(a) {
	if (a.short_answer.trim().length > 400) return `Die Kurzantwort hat mehr als 400 Zeichen.`;
	const slug = a.related_product.trim();
	if (slug !== "" && !PRODUCT_SLUG.test(slug)) return "Passende Leistung: bitte die Kurzadresse (Slug) der Shop-Leistung eintragen, z. B. website-check.";
	const faq = cleanFaq(a.faq);
	if (faq.length > 6) return `Höchstens 6 Fragen.`;
	if (faq.some((f) => f.question === "" || f.answer === "")) return "Jede Frage braucht eine Antwort.";
	return null;
}
/** The answer blocks of a loaded post; anything malformed reads as empty. */
function answerFromPost(d) {
	const faq = Array.isArray(d.faq) ? d.faq.flatMap((f) => f && typeof f === "object" && typeof f.question === "string" && typeof f.answer === "string" ? [{
		question: f.question,
		answer: f.answer
	}] : []) : [];
	return {
		short_answer: typeof d.short_answer === "string" ? d.short_answer : "",
		related_product: typeof d.related_product === "string" ? d.related_product : "",
		faq
	};
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/PostAnswerFields.tsx
/**
* The editor's answer blocks: short answer, fitting shop service, FAQ.
* All optional; each language of an article has its own.
*/
function PostAnswerFields({ value, onChange }) {
	const setFaq = (faq) => onChange({
		...value,
		faq
	});
	const setItem = (i, patch) => setFaq(value.faq.map((f, j) => j === i ? {
		...f,
		...patch
	} : f));
	return /* @__PURE__ */ jsxs("fieldset", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("legend", { children: "Antwort-Bausteine (optional)" }),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: [
					"Kurzantwort",
					/* @__PURE__ */ jsx("textarea", {
						className: "field-boxed",
						value: value.short_answer,
						onChange: (e) => onChange({
							...value,
							short_answer: e.target.value
						}),
						maxLength: 400,
						rows: 3,
						placeholder: "Zwei, drei Sätze, die die Leitfrage des Artikels direkt beantworten"
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "marginalia",
						children: [
							value.short_answer.length,
							" / ",
							400,
							" Zeichen"
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: [
					"Passende Leistung (Slug im Shop)",
					/* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						value: value.related_product,
						onChange: (e) => onChange({
							...value,
							related_product: e.target.value
						}),
						maxLength: 100,
						placeholder: "z. B. website-check"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "marginalia",
						children: "Erscheint nur, solange die Leistung im Shop veröffentlicht ist."
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-field-row",
				children: [
					/* @__PURE__ */ jsxs("span", { children: [
						"Häufige Fragen (",
						value.faq.length,
						" / ",
						6,
						")"
					] }),
					/* @__PURE__ */ jsx("ul", {
						className: "tds-list",
						children: value.faq.map((f, i) => /* @__PURE__ */ jsxs("li", {
							className: "tds-list__row tds-stack tds-stack--tight",
							children: [
								/* @__PURE__ */ jsxs("label", {
									className: "tds-field-row",
									children: [
										"Frage ",
										i + 1,
										/* @__PURE__ */ jsx("input", {
											className: "field-boxed",
											value: f.question,
											onChange: (e) => setItem(i, { question: e.target.value }),
											maxLength: 200
										})
									]
								}),
								/* @__PURE__ */ jsxs("label", {
									className: "tds-field-row",
									children: [
										"Antwort ",
										i + 1,
										/* @__PURE__ */ jsx("textarea", {
											className: "field-boxed",
											value: f.answer,
											onChange: (e) => setItem(i, { answer: e.target.value }),
											maxLength: ANSWER_MAX,
											rows: 2
										})
									]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "tds-toolbar",
									children: /* @__PURE__ */ jsxs("button", {
										type: "button",
										className: "btn btn-ghost",
										onClick: () => setFaq(value.faq.filter((_, j) => j !== i)),
										children: [
											"Frage ",
											i + 1,
											" entfernen"
										]
									})
								})
							]
						}, i))
					}),
					value.faq.length < 6 ? /* @__PURE__ */ jsx("div", {
						className: "tds-toolbar",
						children: /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "btn btn-ghost",
							onClick: () => setFaq([...value.faq, {
								question: "",
								answer: ""
							}]),
							children: "Frage hinzufügen"
						})
					}) : null
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/BlogsList.tsx
var EMPTY_POST = {
	slug: "",
	lang: "de",
	category: "allgemein",
	title: "",
	excerpt: "",
	meta_description: "",
	tags: "",
	short_answer: "",
	related_product: "",
	faq: [],
	cover_hint: "",
	body: "",
	author_id: 0,
	draft: true,
	published_at: ""
};
/**
* Blog-CMS — the CONTENT screen: pick a blog, pick an article, edit it.
*
* ### What is deliberately NOT here any more
*
* Adding and connecting a blog moved to **Einstellungen → Blog-CMS**
* (`BlogRegistry.tsx`). Connection controls were sitting above the article list, on
* the screen someone opens to write. This one answers a single question: what
* does this article say.
*
* ### Stale-while-revalidate
*
* The blog list, the article list and the author list all read through
* `useCachedJson`, so returning to this screen paints last visit's contents
* immediately and refreshes them behind the user. A list being refreshed wears
* `tds-stale` — dimmed and pulsing — because data that may already be wrong
* must not look current.
*/
function BlogsList() {
	const blogsQuery = useCachedJson("/blogs");
	const blogs = useMemo(() => blogsQuery.data?.blogs ?? [], [blogsQuery.data]);
	const [selectedKey, setSelectedKey] = useState(null);
	const selected = blogs.find((b) => b.blog_key === selectedKey) ?? blogs[0] ?? null;
	if (blogsQuery.loading) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	if (blogsQuery.error && blogs.length === 0) return /* @__PURE__ */ jsxs(Alert, { children: [
		"Blogs konnten nicht geladen werden (",
		blogsQuery.error.message,
		")."
	] });
	if (blogs.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: "tds-empty",
		children: [/* @__PURE__ */ jsx("p", { children: "Noch kein Blog verbunden." }), /* @__PURE__ */ jsxs("p", {
			className: "marginalia",
			children: [
				"Blogs werden unter ",
				/* @__PURE__ */ jsx("a", {
					className: "link-underline",
					href: "/einstellungen",
					children: "Einstellungen → Blog-CMS"
				}),
				" ",
				"hinzugefügt. Dort liegt auch, wohin ein veröffentlichter Beitrag den Seiten-Cache schickt."
			]
		})]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: staleClass(blogsQuery.stale, "blog-list tds-stack"),
		"aria-busy": blogsQuery.stale,
		children: [
			blogsQuery.error ? /* @__PURE__ */ jsxs(Alert, { children: [
				"Die Blog-Liste konnte nicht aktualisiert werden (",
				blogsQuery.error.message,
				"). Die angezeigten Daten können veraltet sein."
			] }) : null,
			blogs.length > 1 ? /* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				role: "group",
				"aria-label": "Blog wählen",
				children: blogs.map((b) => /* @__PURE__ */ jsxs("button", {
					type: "button",
					className: b.blog_key === selected?.blog_key ? "chip tds-tab chip--info" : "chip tds-tab chip--neutral",
					"aria-pressed": b.blog_key === selected?.blog_key,
					onClick: () => setSelectedKey(b.blog_key),
					children: [b.name, b.blog_key === selected?.blog_key ? /* @__PURE__ */ jsx(TabIndicator, { group: "blog-picker" }) : null]
				}, b.id))
			}) : null,
			selected ? /* @__PURE__ */ jsx(Presence, {
				view: selected.blog_key,
				children: /* @__PURE__ */ jsx(BlogPosts, { blog: selected }, selected.blog_key)
			}) : null
		]
	});
}
/** One blog's articles, plus the editor for the chosen one. */
function BlogPosts({ blog }) {
	const postsQuery = useCachedJson(`/blogs/${blog.blog_key}/posts`);
	const posts = postsQuery.data?.posts ?? [];
	const authorsQuery = useCachedJson("/blog/authors");
	const authors = useMemo(() => authorsQuery.data?.authors ?? [], [authorsQuery.data]);
	const [editing, setEditing] = useState(null);
	/** True when the editor targets an existing (blog, slug, lang) — locks slug/lang. */
	const [isExisting, setIsExisting] = useState(false);
	const [backfillStatus, setBackfillStatus] = useState(null);
	const [cacheStatus, setCacheStatus] = useState(null);
	const cacheConfigured = Boolean((blog.cache_url ?? "").trim());
	const backfill = async () => {
		setBackfillStatus("Übersetzungen werden erzeugt …");
		const res = await apiFetch(`/blogs/${blog.blog_key}/translations/backfill`, { method: "POST" }).catch(() => null);
		if (res === null) {
			setBackfillStatus(null);
			toast.danger("Übersetzungslauf fehlgeschlagen, die API ist nicht erreichbar.");
			return;
		}
		if (res.ok) {
			const d = await res.json().catch(() => ({}));
			setBackfillStatus(null);
			toast.success(`Fertig: ${d.created ?? 0} erstellt, ${d.skipped ?? 0} übersprungen.`);
			invalidate(`/blogs/${blog.blog_key}/`);
		} else if (res.status === 503) setBackfillStatus("Automatische Übersetzung ist nicht konfiguriert (Einstellungen → Blog-CMS).");
		else {
			setBackfillStatus(null);
			toast.danger(`Übersetzungslauf fehlgeschlagen (HTTP ${res.status}).`);
		}
	};
	/**
	* Re-render the cached pages of ONE article.
	*
	* This is the case the whole page cache exists for: correcting one paragraph
	* used to cost a rebuild of the entire corpus. Publishing does it by itself —
	* this button is the catch-up for when that did not land.
	*/
	const rebuildArticle = async (slug) => {
		setCacheStatus(`Seiten von „${slug}“ werden neu gebaut …`);
		const res = await sendJson(`/blogs/${blog.blog_key}/cache/rebuild`, "POST", { slug }).catch(() => null);
		if (res === null) {
			setCacheStatus(null);
			toast.danger("Cache-Neubau fehlgeschlagen, die API ist nicht erreichbar.");
			return;
		}
		if (res.ok) {
			setCacheStatus(null);
			toast.success(`Cache-Neubau für „${slug}“ wurde angefragt.`);
		} else if (res.status === 422) setCacheStatus("Für diesen Blog ist keine Adresse hinterlegt (Einstellungen → Blog-CMS).");
		else if (res.status === 503) setCacheStatus("Der Seiten-Cache ist nicht vollständig konfiguriert (Token unter Einstellungen → Blog-CMS prüfen).");
		else {
			setCacheStatus(null);
			toast.danger(`Cache-Neubau fehlgeschlagen (HTTP ${res.status}).`);
		}
	};
	const openPost = async (p) => {
		const res = await apiFetch(`/blogs/${blog.blog_key}/posts/${p.slug}?lang=${p.lang}`).catch(() => null);
		if (res === null) {
			toast.danger("Beitrag konnte nicht geladen werden, die API ist nicht erreichbar.");
			return;
		}
		if (!res.ok) {
			toast.danger(`Beitrag konnte nicht geladen werden (HTTP ${res.status}).`);
			return;
		}
		const d = await res.json();
		setIsExisting(true);
		setEditing({
			slug: p.slug,
			lang: p.lang,
			category: d.category ?? "allgemein",
			title: d.title ?? p.title,
			excerpt: d.excerpt ?? "",
			meta_description: d.meta_description ?? "",
			tags: d.tags ?? "",
			...answerFromPost(d),
			cover_hint: d.cover_hint ?? "",
			body: d.body ?? "",
			author_id: d.author_id ?? 0,
			draft: Boolean(d.draft ?? p.draft),
			published_at: toLocalInput(d.published_at ?? p.published_at)
		});
	};
	const newPost = () => {
		setIsExisting(false);
		setEditing({ ...EMPTY_POST });
	};
	const editor = editing ? /* @__PURE__ */ jsx(PostEditor, {
		blogKey: blog.blog_key,
		post: editing,
		isExisting,
		authors,
		cacheConfigured,
		onDone: () => {
			setEditing(null);
			invalidate(`/blogs/${blog.blog_key}/`);
		},
		onCancel: () => setEditing(null)
	}) : null;
	const list = /* @__PURE__ */ jsxs("div", {
		className: "blog-posts tds-stack",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "tds-row tds-row--between",
				children: [/* @__PURE__ */ jsx("h2", { children: blog.name }), /* @__PURE__ */ jsx("button", {
					className: "btn btn-ghost",
					type: "button",
					onClick: newPost,
					children: "Neuer Beitrag"
				})]
			}),
			postsQuery.error ? /* @__PURE__ */ jsx(Alert, { children: posts.length === 0 ? `Beiträge konnten nicht geladen werden (${postsQuery.error.message}).` : `Die Beiträge konnten nicht aktualisiert werden (${postsQuery.error.message}). Die angezeigten Daten können veraltet sein.` }) : null,
			/* @__PURE__ */ jsx(Collapse, {
				open: Boolean(cacheStatus),
				children: /* @__PURE__ */ jsx(Alert, {
					tone: "neutral",
					children: cacheStatus
				})
			}),
			postsQuery.loading ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : posts.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Noch keine Beiträge."
			}) : /* @__PURE__ */ jsx(AnimatedList, {
				className: staleClass(postsQuery.stale, "tds-list"),
				"aria-busy": postsQuery.stale,
				children: posts.map((p) => /* @__PURE__ */ jsxs(AnimatedItem, {
					className: "tds-list__row",
					children: [/* @__PURE__ */ jsxs("button", {
						className: "btn btn-ghost flex-wrap text-left min-w-0 max-w-full",
						type: "button",
						onClick: () => openPost(p),
						children: [
							/* @__PURE__ */ jsx("strong", { children: p.title }),
							" ",
							/* @__PURE__ */ jsx("code", {
								className: "break-all",
								children: p.slug
							}),
							/* @__PURE__ */ jsx("span", {
								className: "chip chip--neutral",
								children: p.lang
							}),
							isScheduled(p) && p.published_at ? /* @__PURE__ */ jsxs("span", {
								className: "chip chip--info",
								children: ["Geplant für ", formatSchedule(p.published_at)]
							}) : /* @__PURE__ */ jsx("span", {
								className: `chip chip--${p.draft ? "warning" : "success"}`,
								children: p.draft ? "Entwurf" : "Veröffentlicht"
							}),
							p.machine_translated ? /* @__PURE__ */ jsx("span", {
								className: "chip chip--info",
								title: "Automatisch übersetzt",
								children: "Auto-Übersetzung"
							}) : null,
							p.author_name ? /* @__PURE__ */ jsxs("span", {
								className: "text-xs opacity-60",
								children: [" · ", p.author_name]
							}) : null
						]
					}), p.draft ? null : /* @__PURE__ */ jsx("button", {
						className: "btn btn-ghost",
						type: "button",
						onClick: () => rebuildArticle(p.slug),
						title: "Nur die Seiten dieses Beitrags neu rendern",
						children: "Cache neu bauen"
					})]
				}, `${p.slug}-${p.lang}`))
			}),
			/* @__PURE__ */ jsx(AuthorManager, {
				authors,
				loading: authorsQuery.loading,
				stale: authorsQuery.stale,
				error: authorsQuery.error,
				onChange: () => invalidate("/blog/authors")
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "blog-translate",
				children: [
					/* @__PURE__ */ jsx("h3", { children: "Automatische Übersetzung" }),
					/* @__PURE__ */ jsx("p", {
						className: "marginalia",
						children: "Beim Speichern eines veröffentlichten Beitrags wird die Gegensprache per DeepL erzeugt (Schlüssel unter Einstellungen → Blog-CMS). Vorhandene Beiträge lassen sich hier nachziehen."
					}),
					/* @__PURE__ */ jsx(Collapse, {
						open: Boolean(backfillStatus),
						children: /* @__PURE__ */ jsx(Alert, {
							tone: "neutral",
							children: backfillStatus
						})
					}),
					/* @__PURE__ */ jsx("button", {
						className: "btn btn-primary",
						type: "button",
						onClick: backfill,
						children: "Übersetzungen nachziehen"
					})
				]
			})
		]
	});
	const view = editing ? `edit-${isExisting ? `${editing.slug}-${editing.lang}` : "new"}` : "list";
	return /* @__PURE__ */ jsx(Presence, {
		view,
		children: editor ?? list
	});
}
function PostEditor({ blogKey, post, isExisting, authors, cacheConfigured, onDone, onCancel }) {
	const [form, setForm] = useState(post);
	const [status, setStatus] = useState(null);
	const [busy, setBusy] = useState(false);
	const [preview, setPreview] = useState(false);
	const [confirmDelete, setConfirmDelete] = useState(false);
	const set = (field, value) => setForm((f) => ({
		...f,
		[field]: value
	}));
	const save = async () => {
		if (!/^[a-z0-9-]{2,64}$/.test(form.slug)) {
			setStatus("Slug muss kebab-case sein (a-z, 0-9, -).");
			return;
		}
		if (form.title.trim() === "" || form.body.trim() === "") {
			setStatus("Titel und Inhalt sind erforderlich.");
			return;
		}
		const answerIssue = answerProblem(form);
		if (answerIssue !== null) {
			setStatus(answerIssue);
			return;
		}
		setBusy(true);
		setStatus(null);
		const res = await sendJson(`/blogs/${blogKey}/posts/${form.slug}`, "PUT", {
			lang: form.lang,
			category: form.category.trim() || "allgemein",
			title: form.title.trim(),
			excerpt: form.excerpt.trim(),
			meta_description: form.meta_description.trim(),
			tags: form.tags.trim(),
			short_answer: form.short_answer.trim(),
			related_product: form.related_product.trim(),
			faq: cleanFaq(form.faq),
			cover_hint: form.cover_hint.trim(),
			body: form.body,
			author_id: form.author_id,
			draft: form.draft,
			published_at: form.draft ? "" : form.published_at
		}).catch(() => null);
		setBusy(false);
		if (res === null) {
			toast.danger("Speichern fehlgeschlagen, die API ist nicht erreichbar.");
			return;
		}
		if (!res.ok) {
			toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
			return;
		}
		const body = await res.json().catch(() => ({}));
		const scheduled = isScheduled({
			draft: form.draft,
			published_at: form.published_at || null
		});
		toast.success(scheduled ? `Beitrag geplant für ${formatSchedule(form.published_at)}. Er erscheint dann automatisch.` : body.cached === true ? "Beitrag gespeichert, der Neubau seiner Seiten wurde angefragt." : form.draft ? "Entwurf gespeichert. Entwürfe sind nicht öffentlich." : cacheConfigured ? "Beitrag gespeichert. Der Seiten-Cache konnte nicht angestoßen werden." : "Beitrag gespeichert. Für diesen Blog ist kein Seiten-Cache hinterlegt.");
		onDone();
	};
	const remove = async () => {
		setBusy(true);
		const res = await apiFetch(`/blogs/${blogKey}/posts/${form.slug}?lang=${form.lang}`, { method: "DELETE" }).catch(() => null);
		setBusy(false);
		setConfirmDelete(false);
		if (res === null) {
			toast.danger("Löschen fehlgeschlagen, die API ist nicht erreichbar.");
			return;
		}
		if (res.ok) {
			toast.success("Beitrag gelöscht.");
			onDone();
		} else toast.danger(`Löschen fehlgeschlagen (HTTP ${res.status}).`);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "blog-editor",
		children: [
			/* @__PURE__ */ jsx("button", {
				className: "btn btn-ghost",
				type: "button",
				onClick: onCancel,
				children: "← Beiträge"
			}),
			/* @__PURE__ */ jsx("h2", { children: isExisting ? "Beitrag bearbeiten" : "Neuer Beitrag" }),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: ["Slug", /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: form.slug,
							onChange: (e) => set("slug", e.target.value),
							placeholder: "mein-beitrag",
							disabled: isExisting
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: ["Sprache", /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: form.lang,
							onChange: (e) => set("lang", e.target.value),
							disabled: isExisting,
							children: [/* @__PURE__ */ jsx("option", {
								value: "de",
								children: "de"
							}), /* @__PURE__ */ jsx("option", {
								value: "en",
								children: "en"
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: ["Kategorie", /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: form.category,
							onChange: (e) => set("category", e.target.value),
							placeholder: "allgemein"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: ["Autor", /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: String(form.author_id),
							onChange: (e) => set("author_id", Number(e.target.value)),
							children: [/* @__PURE__ */ jsx("option", {
								value: "0",
								children: "Kein Autor"
							}), authors.map((a) => /* @__PURE__ */ jsx("option", {
								value: a.id,
								children: a.name
							}, a.id))]
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Titel", /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: form.title,
					onChange: (e) => set("title", e.target.value),
					placeholder: "Titel des Beitrags"
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Auszug", /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: form.excerpt,
					onChange: (e) => set("excerpt", e.target.value),
					placeholder: "Kurzbeschreibung (optional)"
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Cover-Hinweis", /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: form.cover_hint,
					onChange: (e) => set("cover_hint", e.target.value),
					placeholder: "Bild-Hinweis (optional)"
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Meta-Description (SEO)", /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: form.meta_description,
					onChange: (e) => set("meta_description", e.target.value),
					maxLength: 300,
					placeholder: "Suchmaschinen-Beschreibung (≤160 Zeichen ideal)"
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Tags / Keywords", /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: form.tags,
					onChange: (e) => set("tags", e.target.value),
					maxLength: 200,
					placeholder: "komma, getrennt, keywords"
				})]
			}),
			/* @__PURE__ */ jsx(PostAnswerFields, {
				value: {
					short_answer: form.short_answer,
					related_product: form.related_product,
					faq: form.faq
				},
				onChange: (a) => setForm((f) => ({
					...f,
					...a
				}))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-field-row",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("span", { children: "Inhalt (Markdown)" }), /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost text-xs ml-auto",
						onClick: () => setPreview((v) => !v),
						children: preview ? "Bearbeiten" : "Vorschau"
					})]
				}), preview ? /* @__PURE__ */ jsx("div", {
					className: "blog-editor__preview prose",
					dangerouslySetInnerHTML: { __html: renderMarkdown(form.body) }
				}) : /* @__PURE__ */ jsx("textarea", {
					className: "field-boxed",
					value: form.body,
					onChange: (e) => set("body", e.target.value),
					rows: 18,
					spellCheck: false,
					placeholder: "# Überschrift\n\nText in Markdown …"
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "blog-editor__publish",
				children: [/* @__PURE__ */ jsx("input", {
					type: "checkbox",
					checked: !form.draft,
					onChange: (e) => set("draft", !e.target.checked)
				}), "Veröffentlichen (sonst Entwurf)"]
			}),
			form.draft ? null : /* @__PURE__ */ jsxs("div", {
				className: "tds-field-row",
				children: [
					/* @__PURE__ */ jsx("label", {
						htmlFor: "blog-editor-published-at",
						children: "Veröffentlichen am (Zeit in Berlin)"
					}),
					/* @__PURE__ */ jsx("input", {
						id: "blog-editor-published-at",
						className: "field-boxed",
						type: "datetime-local",
						value: form.published_at,
						onChange: (e) => set("published_at", e.target.value),
						"aria-describedby": "blog-editor-published-at-hint"
					}),
					/* @__PURE__ */ jsx("span", {
						id: "blog-editor-published-at-hint",
						className: "text-xs opacity-70",
						children: "Leer lassen für sofort. Ein Termin in der Zukunft plant den Beitrag: Er bleibt bis dahin unsichtbar und erscheint dann automatisch, mit bis zu 15 Minuten Verzögerung."
					})
				]
			}),
			/* @__PURE__ */ jsx(Collapse, {
				open: Boolean(status),
				children: /* @__PURE__ */ jsx(Alert, { children: status })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx("button", {
					className: "btn btn-primary",
					type: "button",
					onClick: save,
					disabled: busy,
					children: "Speichern"
				}), isExisting ? /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-danger",
					onClick: () => setConfirmDelete(true),
					disabled: busy,
					children: "Löschen"
				}) : null]
			}),
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: confirmDelete,
				title: `Beitrag „${form.title || form.slug}“ löschen?`,
				message: "Die Sprachfassung wird dauerhaft entfernt. Das lässt sich nicht rückgängig machen.",
				busy,
				onConfirm: () => void remove(),
				onCancel: () => setConfirmDelete(false)
			})
		]
	});
}
/**
* Edit one byline in place. Removing and re-adding an author would detach
* every post (ON DELETE SET NULL), so a typo in a bio needs its own route.
*/
function AuthorEditRow({ author, onDone }) {
	const [name, setName] = useState(author.name);
	const [bio, setBio] = useState(author.bio ?? "");
	const [avatar, setAvatar] = useState(author.avatar_url ?? "");
	const [problem, setProblem] = useState(null);
	const [saving, setSaving] = useState(false);
	const save = async () => {
		if (name.trim().length < 2) {
			setProblem("Name ist erforderlich.");
			return;
		}
		setSaving(true);
		const res = await sendJson(`/blog/authors/${author.id}`, "PUT", {
			name: name.trim(),
			bio: bio.trim(),
			avatar_url: avatar.trim()
		}).catch(() => null);
		setSaving(false);
		if (res === null) {
			toast.danger("Speichern fehlgeschlagen, die API ist nicht erreichbar.");
			return;
		}
		if (!res.ok) {
			toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
			return;
		}
		toast.success("Autor gespeichert. Veröffentlichte Seiten zeigen die Änderung nach dem nächsten Cache-Neubau.");
		onDone(true);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-end gap-2 w-full",
		children: [
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: [/* @__PURE__ */ jsx("span", { children: "Name" }), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: name,
					onChange: (e) => setName(e.target.value)
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row grow",
				children: [/* @__PURE__ */ jsx("span", { children: "Kurzbio" }), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: bio,
					onChange: (e) => setBio(e.target.value)
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: [/* @__PURE__ */ jsx("span", { children: "Avatar-URL" }), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					value: avatar,
					onChange: (e) => setAvatar(e.target.value)
				})]
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-primary",
				disabled: saving,
				onClick: () => void save(),
				children: "Speichern"
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn",
				disabled: saving,
				onClick: () => onDone(false),
				children: "Abbrechen"
			}),
			/* @__PURE__ */ jsx(Collapse, {
				open: Boolean(problem),
				children: /* @__PURE__ */ jsx(Alert, { children: problem })
			})
		]
	});
}
/** Manage the byline registry: list authors, add, edit or remove one. */
function AuthorManager({ authors, loading, stale, error, onChange }) {
	const [name, setName] = useState("");
	const [bio, setBio] = useState("");
	const [avatar, setAvatar] = useState("");
	const [status, setStatus] = useState(null);
	const [panelUsers, setPanelUsers] = useState([]);
	const [pickedUser, setPickedUser] = useState("");
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const [editingId, setEditingId] = useState(null);
	useEffect(() => {
		apiFetch("/auth/admin/users").then((r) => r.ok ? r.json() : { users: [] }).then((d) => setPanelUsers((d.users ?? []).filter((u) => u.isBlogAuthor || u.isAdmin))).catch(() => setPanelUsers([]));
	}, []);
	const linkedUserIds = new Set(authors.map((a) => a.user_id).filter((v) => typeof v === "number"));
	const importable = panelUsers.filter((u) => !linkedUserIds.has(u.id));
	const post = async (payload, reset) => {
		const res = await sendJson("/blog/authors", "POST", payload).catch(() => null);
		if (res === null) {
			toast.danger("Speichern fehlgeschlagen, die API ist nicht erreichbar.");
			return;
		}
		if (res.ok) {
			reset?.();
			setStatus(null);
			onChange();
		} else toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
	};
	const add = () => {
		if (name.trim().length < 2) {
			setStatus("Name ist erforderlich.");
			return;
		}
		post({
			name: name.trim(),
			bio: bio.trim(),
			avatar_url: avatar.trim()
		}, () => {
			setName("");
			setBio("");
			setAvatar("");
		});
	};
	const importUser = () => {
		const u = panelUsers.find((x) => String(x.id) === pickedUser);
		if (!u) return;
		post({
			user_id: u.id,
			name: (u.name ?? u.email).trim()
		}, () => setPickedUser(""));
	};
	const confirmRemove = async () => {
		const a = pendingDelete;
		if (!a) return;
		setDeleting(true);
		try {
			const res = await apiFetch(`/blog/authors/${a.id}`, { method: "DELETE" });
			setPendingDelete(null);
			if (res.ok) onChange();
		} catch {
			setPendingDelete(null);
			toast.danger("Löschen fehlgeschlagen, die API ist nicht erreichbar.");
		} finally {
			setDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "blog-authors",
		children: [
			/* @__PURE__ */ jsx("h3", { children: "Autoren" }),
			error ? /* @__PURE__ */ jsx(Alert, { children: authors.length === 0 ? `Autoren konnten nicht geladen werden (${error.message}).` : `Die Autoren konnten nicht aktualisiert werden (${error.message}). Die angezeigten Daten können veraltet sein.` }) : null,
			loading ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : authors.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "text-xs opacity-60",
				children: "Noch keine Autoren."
			}) : /* @__PURE__ */ jsx(AnimatedList, {
				className: staleClass(stale, "tds-list"),
				"aria-busy": stale,
				children: authors.map((a) => /* @__PURE__ */ jsx(AnimatedItem, {
					className: "tds-list__row",
					children: editingId === a.id ? /* @__PURE__ */ jsx(AuthorEditRow, {
						author: a,
						onDone: (saved) => {
							setEditingId(null);
							if (saved) onChange();
						}
					}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
						/* @__PURE__ */ jsx("strong", { children: a.name }),
						a.user_id ? /* @__PURE__ */ jsx("span", {
							className: "chip chip--cat-violet",
							children: "Panel-Nutzer"
						}) : null,
						a.bio ? /* @__PURE__ */ jsx("span", {
							className: "text-xs opacity-60",
							children: a.bio
						}) : null,
						/* @__PURE__ */ jsx("button", {
							type: "button",
							className: "btn text-xs ml-auto",
							onClick: () => setEditingId(a.id),
							children: "Bearbeiten"
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							className: "btn btn-danger text-xs",
							onClick: () => setPendingDelete(a),
							children: "Entfernen"
						})
					] })
				}, a.id))
			}),
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: pendingDelete !== null,
				title: `Autor „${pendingDelete?.name ?? ""}“ entfernen?`,
				message: "Bestehende Beiträge behalten die Byline nicht.",
				confirmLabel: "Entfernen",
				busy: deleting,
				onConfirm: () => void confirmRemove(),
				onCancel: () => setPendingDelete(null)
			}),
			importable.length > 0 ? /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end gap-2 mt-3",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: [/* @__PURE__ */ jsx("span", { children: "Aus Panel-Nutzer" }), /* @__PURE__ */ jsxs("select", {
						className: "field-boxed",
						value: pickedUser,
						onChange: (e) => setPickedUser(e.target.value),
						children: [/* @__PURE__ */ jsx("option", {
							value: "",
							children: "Nutzer wählen"
						}), importable.map((u) => /* @__PURE__ */ jsx("option", {
							value: u.id,
							children: u.name ?? u.email
						}, u.id))]
					})]
				}), /* @__PURE__ */ jsx("button", {
					className: "btn btn-primary",
					type: "button",
					onClick: importUser,
					disabled: pickedUser === "",
					children: "Als Autor übernehmen"
				})]
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end gap-2 mt-2",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: [/* @__PURE__ */ jsx("span", { children: "Gast-Autor" }), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "Name (Gast-Autor)"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: [/* @__PURE__ */ jsx("span", { children: "Kurzbio" }), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: bio,
							onChange: (e) => setBio(e.target.value),
							placeholder: "Kurzbio (optional)"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: [/* @__PURE__ */ jsx("span", { children: "Avatar-URL" }), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: avatar,
							onChange: (e) => setAvatar(e.target.value),
							placeholder: "Avatar-URL (optional)"
						})]
					}),
					/* @__PURE__ */ jsx("button", {
						className: "btn btn-primary",
						type: "button",
						onClick: add,
						children: "Autor hinzufügen"
					})
				]
			}),
			/* @__PURE__ */ jsx(Collapse, {
				open: Boolean(status),
				children: /* @__PURE__ */ jsx(Alert, { children: status })
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/pages/Index.astro
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Blog-CMS</h1></div>${renderComponent($$result, "BlogsList", BlogsList, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/BlogsList.tsx",
		"client:component-export": "default"
	})}</section>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-blog-cms/pages/Index.astro", void 0);
// node_modules/.tds-frontend/routes/blog.astro
var blog_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Blog,
	file: () => $$file,
	url: () => void 0
});
var $$Blog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Blog-CMS" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Index, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/blog.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.tds-frontend/routes/blog.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/blog@_@astro
var page = () => blog_exports;
export { page };
