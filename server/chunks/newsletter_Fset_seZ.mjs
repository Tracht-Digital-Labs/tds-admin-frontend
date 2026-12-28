import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { $ as createComponent, E as StatusChip, F as sendJson, G as formatDate, K as formatDateTime, N as describeFailure, O as TabPanel, T as Spinner, X as toast, j as apiFetch, k as Tabs, t as $$Layout, y as ConfirmDialog } from "./Layout_BXCyjUSg.mjs";
import { useState } from "react";
import { i as useCachedJson, n as invalidate, r as staleClass } from "./chunk-73NHKRAR_B7bMBOVz.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/newsletterSend.ts
/** What a failed send action means for the person at the panel. */
async function sendFailure(res, action) {
	const body = await res?.clone().json().catch(() => null);
	if (body?.code === "mailer") return "Es ist kein E-Mail-Versand eingerichtet (Einstellungen → E-Mail (SMTP)).";
	if (body?.code === "origin") return "Der Blog ist nicht verbunden (Einstellungen → Blog). Ohne seine Adresse gibt es keine Links für die E-Mail.";
	return describeFailure(res, action);
}
/**
* Ask for batches until nobody is left, reporting after each. Returns null
* when the issue is finished, otherwise why it stopped; the rest stays queued.
*
* A batch in which every mail fails stops the run: the mail server is the
* problem then, and going on would only mark the whole list as failed.
*/
async function sendAll(issuePath, onBatch) {
	for (;;) {
		const res = await sendJson(`${issuePath}/batch`, "POST").catch(() => null);
		if (!res?.ok) return sendFailure(res, "Versand unterbrochen");
		const result = await res.json();
		onBatch(result);
		if (result.sent === 0 && result.failed > 0) return "Der Mailserver hat alle E-Mails abgelehnt. Bitte prüfen Sie Einstellungen → E-Mail (SMTP).";
		if (result.remaining === 0) return null;
		if (result.sent === 0) return "Eine andere Sitzung verschickt gerade die letzten E-Mails. Bitte sehen Sie in einigen Minuten noch einmal nach.";
	}
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/NewsletterEditor.tsx
/** The API's limit (`NewsletterRoutes::POSTS_MAX`). */
var POSTS_MAX = 10;
/** Write one issue: subject, introduction and the articles it links to. */
function NewsletterEditor({ blogKey, draft, onClose }) {
	const base = `/blogs/${blogKey}/newsletter`;
	const [form, setForm] = useState(draft);
	const [testEmail, setTestEmail] = useState("");
	const [busy, setBusy] = useState(false);
	const [problem, setProblem] = useState(null);
	const postsQuery = useCachedJson(`${base}/posts`);
	const published = (postsQuery.data?.posts ?? []).filter((p) => p.lang === form.lang);
	const posts = [...postsQuery.data ? form.post_slugs.filter((slug) => !published.some((p) => p.slug === slug)).map((slug) => ({
		slug,
		lang: form.lang,
		title: `${slug} (nicht in der Liste der veröffentlichten Beiträge)`
	})) : [], ...published];
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	/** Save and return the issue's id, or null when it did not work. */
	const save = async () => {
		if (form.subject.trim() === "" || form.intro.trim() === "" && form.post_slugs.length === 0) {
			setProblem("Bitte geben Sie einen Betreff an, dazu eine Einleitung oder mindestens einen Beitrag.");
			return null;
		}
		setProblem(null);
		const { id, lang, subject, intro, post_slugs } = form;
		const res = await sendJson(id === null ? `${base}/issues` : `${base}/issues/${id}`, id === null ? "POST" : "PUT", {
			lang,
			subject,
			intro,
			post_slugs
		}).catch(() => null);
		if (!res?.ok) {
			toast.danger(describeFailure(res, "Speichern fehlgeschlagen"));
			return null;
		}
		const saved = id ?? (await res.json()).id;
		set("id", saved);
		return saved;
	};
	const saveAndClose = async () => {
		setBusy(true);
		const id = await save();
		setBusy(false);
		if (id === null) return;
		toast.success("Entwurf gespeichert.");
		onClose();
	};
	const test = async () => {
		setBusy(true);
		const id = await save();
		if (id !== null) {
			const res = await sendJson(`${base}/issues/${id}/test`, "POST", { email: testEmail.trim() }).catch(() => null);
			if (res?.ok) toast.success(`Testmail an ${testEmail.trim()} verschickt.`);
			else if (res?.status === 422) setProblem("Bitte geben Sie eine gültige E-Mail-Adresse für die Testmail an.");
			else if (res?.status === 409) setProblem("Ein ausgewählter Beitrag ist nicht mehr veröffentlicht.");
			else setProblem(await sendFailure(res, "Testmail fehlgeschlagen"));
		}
		setBusy(false);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("h2", { children: draft.id === null ? "Neue Ausgabe" : "Ausgabe bearbeiten" }),
			problem ? /* @__PURE__ */ jsx(Alert, { children: problem }) : null,
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Sprache", /* @__PURE__ */ jsxs("select", {
					className: "field-boxed",
					value: form.lang,
					onChange: (e) => setForm((f) => ({
						...f,
						lang: e.target.value,
						post_slugs: []
					})),
					children: [/* @__PURE__ */ jsx("option", {
						value: "de",
						children: "Deutsch"
					}), /* @__PURE__ */ jsx("option", {
						value: "en",
						children: "Englisch"
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Betreff", /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					maxLength: 200,
					value: form.subject,
					onChange: (e) => set("subject", e.target.value)
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Einleitung (reiner Text, eine Leerzeile trennt Absätze)", /* @__PURE__ */ jsx("textarea", {
					className: "field-boxed",
					rows: 8,
					maxLength: 5e3,
					value: form.intro,
					onChange: (e) => set("intro", e.target.value)
				})]
			}),
			/* @__PURE__ */ jsxs("fieldset", { children: [
				/* @__PURE__ */ jsxs("legend", { children: [
					"Beiträge (",
					form.post_slugs.length,
					" von höchstens ",
					POSTS_MAX,
					")"
				] }),
				postsQuery.error ? /* @__PURE__ */ jsxs(Alert, { children: [
					"Beiträge konnten nicht geladen werden (",
					postsQuery.error.message,
					")."
				] }) : null,
				postsQuery.data && posts.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "tds-empty",
					children: "Keine veröffentlichten Beiträge in dieser Sprache."
				}) : null,
				/* @__PURE__ */ jsx("ul", {
					className: "tds-list",
					children: posts.map((p) => {
						const checked = form.post_slugs.includes(p.slug);
						return /* @__PURE__ */ jsx("li", {
							className: "tds-list__row",
							children: /* @__PURE__ */ jsxs("label", {
								className: "tds-toggle-row",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked,
									disabled: !checked && form.post_slugs.length >= POSTS_MAX,
									onChange: () => set("post_slugs", checked ? form.post_slugs.filter((s) => s !== p.slug) : [...form.post_slugs, p.slug])
								}), p.title]
							})
						}, p.slug);
					})
				})
			] }),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "email",
					"aria-label": "Adresse für die Testmail",
					placeholder: "Adresse für die Testmail",
					value: testEmail,
					onChange: (e) => setTestEmail(e.target.value)
				}), /* @__PURE__ */ jsx("button", {
					className: "btn btn-ghost",
					type: "button",
					disabled: busy || testEmail.trim() === "",
					onClick: () => void test(),
					children: "Speichern und Testmail senden"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx("button", {
					className: "btn btn-primary",
					type: "button",
					disabled: busy,
					onClick: () => void saveAndClose(),
					children: "Entwurf speichern"
				}), /* @__PURE__ */ jsx("button", {
					className: "btn btn-ghost",
					type: "button",
					disabled: busy,
					onClick: onClose,
					children: "Abbrechen"
				})]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/NewsletterIssues.tsx
var STATUS$1 = {
	draft: {
		label: "Entwurf",
		tone: "warning"
	},
	sending: {
		label: "Versand offen",
		tone: "info"
	},
	sent: {
		label: "Versendet",
		tone: "success"
	}
};
var NEW_ISSUE = {
	id: null,
	lang: "de",
	subject: "",
	intro: "",
	post_slugs: []
};
/** Issues: write, test, send, and pick up a send that was interrupted. */
function NewsletterIssues({ blogKey }) {
	const base = `/blogs/${blogKey}/newsletter/issues`;
	const query = useCachedJson(base);
	const subscribers = useCachedJson(`/blogs/${blogKey}/newsletter/subscribers`);
	const issues = query.data?.issues ?? [];
	const [editing, setEditing] = useState(null);
	const [confirm, setConfirm] = useState(null);
	const [busy, setBusy] = useState(false);
	const [progress, setProgress] = useState(null);
	const [problem, setProblem] = useState(null);
	const deliver = async (issue) => {
		let sent = 0;
		setProgress(`„${issue.subject}“ wird verschickt …`);
		const stopped = await sendAll(`${base}/${issue.id}`, (batch) => {
			sent += batch.sent;
			setProgress(`„${issue.subject}“ wird verschickt: ${sent} verschickt, ${batch.remaining} offen.`);
		});
		setProgress(null);
		setProblem(stopped);
		if (stopped === null) toast.success(`Versand abgeschlossen: ${sent} E-Mails verschickt.`);
	};
	/** Run one action at a time, starting with `route` when the issue needs it first. */
	const send = async (issue, route) => {
		setBusy(true);
		setProblem(null);
		setConfirm(null);
		const res = route === null ? null : await sendJson(`${base}/${issue.id}/${route}`, "POST").catch(() => null);
		if (route === null || res?.ok) await deliver(issue);
		else if (route === "start" && res?.status === 422) setProblem("In dieser Sprache gibt es noch keine bestätigten Abonnenten.");
		else if (route === "start" && res?.status === 409) setProblem("Der Versand hat schon begonnen, oder ein ausgewählter Beitrag ist nicht mehr veröffentlicht.");
		else setProblem(await sendFailure(res, "Versand konnte nicht beginnen"));
		setBusy(false);
		invalidate(base);
	};
	const remove = async (issue) => {
		setBusy(true);
		const res = await apiFetch(`${base}/${issue.id}`, { method: "DELETE" }).catch(() => null);
		setBusy(false);
		setConfirm(null);
		if (res?.ok) toast.success("Entwurf gelöscht.");
		else toast.danger(describeFailure(res, "Löschen fehlgeschlagen"));
		invalidate(base);
	};
	if (editing) return /* @__PURE__ */ jsx(NewsletterEditor, {
		blogKey,
		draft: editing,
		onClose: () => {
			setEditing(null);
			invalidate(base);
		}
	});
	const recipients = confirm ? subscribers.data?.counts[`confirmed_${confirm.issue.lang}`] : void 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					className: "btn btn-primary",
					type: "button",
					disabled: busy,
					onClick: () => setEditing(NEW_ISSUE),
					children: "Neue Ausgabe"
				})
			}),
			/* @__PURE__ */ jsx("div", {
				role: "status",
				children: progress ? /* @__PURE__ */ jsxs(Alert, {
					tone: "neutral",
					children: [progress, " Bitte lassen Sie diese Seite geöffnet."]
				}) : null
			}),
			problem ? /* @__PURE__ */ jsx(Alert, { children: problem }) : null,
			query.error ? /* @__PURE__ */ jsxs(Alert, { children: [
				"Ausgaben konnten nicht geladen werden (",
				query.error.message,
				")."
			] }) : null,
			query.loading ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : null,
			query.data && issues.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Noch keine Ausgaben."
			}) : null,
			issues.length > 0 ? /* @__PURE__ */ jsx("ul", {
				className: staleClass(query.stale, "tds-list"),
				"aria-busy": query.stale,
				children: issues.map((issue) => /* @__PURE__ */ jsxs("li", {
					className: "tds-list__row",
					children: [
						/* @__PURE__ */ jsx("strong", { children: issue.subject }),
						/* @__PURE__ */ jsx("span", {
							className: "chip chip--neutral",
							children: issue.lang
						}),
						/* @__PURE__ */ jsx(StatusChip, {
							status: issue.status,
							map: STATUS$1
						}),
						/* @__PURE__ */ jsx("span", {
							className: "marginalia",
							children: summary(issue)
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "tds-row ml-auto",
							children: [
								issue.status === "draft" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
									/* @__PURE__ */ jsx("button", {
										className: "btn btn-ghost",
										type: "button",
										disabled: busy,
										onClick: () => setEditing(issue),
										children: "Bearbeiten"
									}),
									/* @__PURE__ */ jsx("button", {
										className: "btn btn-ghost",
										type: "button",
										disabled: busy,
										onClick: () => setConfirm({
											action: "delete",
											issue
										}),
										children: "Löschen"
									}),
									/* @__PURE__ */ jsx("button", {
										className: "btn btn-primary",
										type: "button",
										disabled: busy,
										onClick: () => setConfirm({
											action: "send",
											issue
										}),
										children: "Versenden"
									})
								] }) : null,
								issue.status === "sending" ? /* @__PURE__ */ jsx("button", {
									className: "btn btn-primary",
									type: "button",
									disabled: busy,
									onClick: () => void send(issue, null),
									children: "Versand fortsetzen"
								}) : null,
								issue.deliveries.failed > 0 ? /* @__PURE__ */ jsx("button", {
									className: "btn btn-ghost",
									type: "button",
									disabled: busy,
									onClick: () => void send(issue, "retry"),
									children: "Fehlgeschlagene erneut senden"
								}) : null
							]
						})
					]
				}, issue.id))
			}) : null,
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: confirm !== null,
				title: confirm?.action === "send" ? "Ausgabe jetzt versenden?" : "Entwurf löschen?",
				message: confirm?.action === "send" ? `„${confirm.issue.subject}“ geht an ${recipients === void 0 ? "alle" : recipients} bestätigte Abonnenten (${confirm.issue.lang}). Das lässt sich nicht zurücknehmen.` : confirm?.issue.subject,
				confirmLabel: confirm?.action === "send" ? "Versenden" : "Löschen",
				destructive: confirm?.action !== "send",
				busy,
				onConfirm: () => {
					if (confirm) confirm.action === "send" ? send(confirm.issue, "start") : remove(confirm.issue);
				},
				onCancel: () => setConfirm(null)
			})
		]
	});
}
function summary(issue) {
	if (issue.status === "draft") return `angelegt ${formatDateTime(issue.created_at)}`;
	const { queued, sending, sent, failed, unclear } = issue.deliveries;
	return [
		`${sent} verschickt`,
		queued + sending > 0 ? `${queued + sending} offen` : "",
		failed > 0 ? `${failed} fehlgeschlagen` : "",
		unclear > 0 ? `${unclear} unklar` : "",
		issue.sent_at ? formatDateTime(issue.sent_at) : ""
	].filter(Boolean).join(", ");
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/NewsletterSubscribers.tsx
var STATUS = {
	confirmed: {
		label: "Bestätigt",
		tone: "success"
	},
	pending: {
		label: "Unbestätigt",
		tone: "warning"
	}
};
/** The subscriber list with search, status filter and removal. */
function NewsletterSubscribers({ blogKey }) {
	const base = `/blogs/${blogKey}/newsletter/subscribers`;
	const [input, setInput] = useState("");
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");
	const params = new URLSearchParams({
		...search ? { q: search } : {},
		...status ? { status } : {}
	}).toString();
	const query = useCachedJson(params ? `${base}?${params}` : base);
	const [removing, setRemoving] = useState(null);
	const [busy, setBusy] = useState(false);
	const submit = (e) => {
		e.preventDefault();
		setSearch(input.trim());
	};
	const remove = async () => {
		if (!removing) return;
		setBusy(true);
		const res = await apiFetch(`${base}/${removing.id}`, { method: "DELETE" }).catch(() => null);
		setBusy(false);
		setRemoving(null);
		if (res?.ok || res?.status === 404) {
			toast.success(`${removing.email} ist ausgetragen.`);
			invalidate(base);
		} else toast.danger(describeFailure(res, "Austragen fehlgeschlagen"));
	};
	const data = query.data;
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			data ? /* @__PURE__ */ jsxs("p", { children: [
				data.counts.confirmed,
				" bestätigt (",
				data.counts.confirmed_de,
				" Deutsch, ",
				data.counts.confirmed_en,
				" Englisch),",
				" ",
				data.counts.pending,
				" unbestätigt"
			] }) : null,
			/* @__PURE__ */ jsxs("form", {
				className: "tds-toolbar",
				role: "search",
				onSubmit: submit,
				children: [
					/* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "search",
						"aria-label": "E-Mail-Adresse suchen",
						placeholder: "E-Mail-Adresse suchen",
						value: input,
						onChange: (e) => setInput(e.target.value)
					}),
					/* @__PURE__ */ jsxs("select", {
						className: "field-boxed",
						"aria-label": "Status",
						value: status,
						onChange: (e) => setStatus(e.target.value),
						children: [
							/* @__PURE__ */ jsx("option", {
								value: "",
								children: "Alle"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "confirmed",
								children: "Bestätigt"
							}),
							/* @__PURE__ */ jsx("option", {
								value: "pending",
								children: "Unbestätigt"
							})
						]
					}),
					/* @__PURE__ */ jsx("button", {
						className: "btn btn-ghost",
						type: "submit",
						children: "Suchen"
					})
				]
			}),
			query.error ? /* @__PURE__ */ jsxs(Alert, { children: [
				"Abonnenten konnten nicht geladen werden (",
				query.error.message,
				").",
				data ? " Die angezeigten Daten können veraltet sein." : ""
			] }) : null,
			query.loading ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : null,
			data && data.subscribers.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: search || status ? "Keine Treffer." : "Noch keine Abonnenten."
			}) : null,
			data && data.subscribers.length > 0 ? /* @__PURE__ */ jsx("ul", {
				className: staleClass(query.stale, "tds-list"),
				"aria-busy": query.stale,
				children: data.subscribers.map((s) => /* @__PURE__ */ jsxs("li", {
					className: "tds-list__row",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "break-all",
							children: s.email
						}),
						/* @__PURE__ */ jsx("span", {
							className: "chip chip--neutral",
							children: s.lang
						}),
						/* @__PURE__ */ jsx(StatusChip, {
							status: s.status,
							map: STATUS
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "marginalia",
							children: ["seit ", formatDate(s.confirmed_at ?? s.created_at)]
						}),
						/* @__PURE__ */ jsx("button", {
							className: "btn btn-ghost ml-auto",
							type: "button",
							"aria-label": `${s.email} austragen`,
							onClick: () => setRemoving(s),
							children: "Austragen"
						})
					]
				}, s.id))
			}) : null,
			data && data.matching > data.subscribers.length ? /* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Die neuesten ",
					data.subscribers.length,
					" von ",
					data.matching,
					". Ältere finden Sie über die Suche."
				]
			}) : null,
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: removing !== null,
				title: "Abonnenten austragen?",
				message: removing ? `${removing.email} wird gelöscht und bekommt keinen Newsletter mehr.` : null,
				confirmLabel: "Austragen",
				busy,
				onConfirm: () => void remove(),
				onCancel: () => setRemoving(null)
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/NewsletterPanel.tsx
var VIEWS = [["subscribers", "Abonnenten"], ["issues", "Ausgaben"]];
/** The newsletter screen: pick a blog (if there is a choice), then subscribers or issues. */
function NewsletterPanel() {
	const query = useCachedJson("/newsletter/blogs");
	const blogs = query.data?.blogs ?? [];
	const [selected, setSelected] = useState(null);
	const [view, setView] = useState("subscribers");
	const blog = blogs.find((b) => b.blog_key === selected) ?? blogs[0];
	if (query.loading) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	if (query.error && !blog) return /* @__PURE__ */ jsxs(Alert, { children: [
		"Blogs konnten nicht geladen werden (",
		query.error.message,
		")."
	] });
	if (!blog) return /* @__PURE__ */ jsx("p", {
		className: "tds-empty",
		children: "Noch kein Blog verbunden. Blogs werden unter Einstellungen → Blog hinzugefügt."
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			blogs.length > 1 ? /* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: ["Blog", /* @__PURE__ */ jsx("select", {
					className: "field-boxed",
					value: blog.blog_key,
					onChange: (e) => setSelected(e.target.value),
					children: blogs.map((b) => /* @__PURE__ */ jsx("option", {
						value: b.blog_key,
						children: b.name
					}, b.blog_key))
				})]
			}) : null,
			/* @__PURE__ */ jsx(Tabs, {
				tabs: VIEWS,
				value: view,
				onChange: setView,
				label: "Newsletter",
				idPrefix: "newsletter"
			}),
			/* @__PURE__ */ jsx(TabPanel, {
				idPrefix: "newsletter",
				id: "subscribers",
				active: view === "subscribers",
				children: /* @__PURE__ */ jsx(NewsletterSubscribers, { blogKey: blog.blog_key }, blog.blog_key)
			}),
			/* @__PURE__ */ jsx(TabPanel, {
				idPrefix: "newsletter",
				id: "issues",
				active: view === "issues",
				children: /* @__PURE__ */ jsx(NewsletterIssues, { blogKey: blog.blog_key }, blog.blog_key)
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/pages/Newsletter.astro
var $$Newsletter$1 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Newsletter</h1></div>${renderComponent($$result, "NewsletterPanel", NewsletterPanel, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/NewsletterPanel.tsx",
		"client:component-export": "default"
	})}</section>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-blog-cms/pages/Newsletter.astro", void 0);
// node_modules/.tds-frontend/routes/newsletter.astro
var newsletter_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Newsletter,
	file: () => $$file,
	url: () => void 0
});
var $$Newsletter = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Newsletter" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Newsletter$1, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/newsletter.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.tds-frontend/routes/newsletter.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/newsletter@_@astro
var page = () => newsletter_exports;
export { page };
