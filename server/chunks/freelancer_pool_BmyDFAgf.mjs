import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_BTnPWBhU.mjs";
import "./compiler_4rUrtOUg.mjs";
import { B as toast, C as Spinner, N as sendJson, Z as createComponent, k as apiFetch, t as $$Layout, v as ConfirmDialog } from "./Layout_W6SVuUD9.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useCallback, useEffect, useState } from "react";
import { n as AnimatedList, o as TabIndicator, t as AnimatedItem } from "./chunk-VY4YAQC3_DuRXQuJ9.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-ext-freelancer-pool/islands/poolEntry.ts
var STATUS_LABELS = {
	new: "Neu",
	contacted: "Kontaktiert",
	archived: "Archiviert"
};
var WORK_MODE_LABELS = {
	remote: "Remote",
	onsite: "Vor Ort",
	both: "Remote und vor Ort"
};
/** The API stores UTC without a zone; shown as a German date. */
function formatDate(utc) {
	const date = /* @__PURE__ */ new Date(`${utc.replace(" ", "T")}Z`);
	return Number.isNaN(date.getTime()) ? utc : date.toLocaleDateString("de-DE", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
/** "linkedin.com/in/erika": host without www plus path, so the row says where a link goes. */
function linkLabel(url) {
	try {
		const u = new URL(url);
		const path = u.pathname.replace(/\/+$/, "");
		return `${u.hostname.replace(/^www\./, "")}${path}`;
	} catch {
		return url;
	}
}
// node_modules/@tracht-digital-labs/tds-ext-freelancer-pool/islands/PoolList.tsx
var FILTERS = [
	{
		value: "new",
		label: STATUS_LABELS.new
	},
	{
		value: "contacted",
		label: STATUS_LABELS.contacted
	},
	{
		value: "archived",
		label: STATUS_LABELS.archived
	},
	{
		value: "",
		label: "Alle"
	}
];
/**
* The freelancer pool: who signed up, with skills, links and contact data,
* filtered by status and searchable. Each entry carries an internal note and
* can be erased for good when someone asks to be removed.
*/
function PoolList() {
	const [entries, setEntries] = useState(null);
	const [failed, setFailed] = useState(false);
	const [filter, setFilter] = useState("new");
	const [search, setSearch] = useState("");
	const [query, setQuery] = useState("");
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	useEffect(() => {
		const t = setTimeout(() => setQuery(search.trim()), 300);
		return () => clearTimeout(t);
	}, [search]);
	const load = useCallback(async () => {
		const params = new URLSearchParams();
		if (filter) params.set("status", filter);
		if (query) params.set("q", query);
		try {
			const res = await apiFetch(`/freelancer-pool/entries?${params}`);
			if (!res.ok) throw new Error(String(res.status));
			const data = await res.json();
			setFailed(false);
			setEntries(data.entries ?? []);
		} catch {
			setFailed(true);
			setEntries([]);
		}
	}, [filter, query]);
	useEffect(() => {
		load();
	}, [load]);
	const patch = async (entry, body, done) => {
		const res = await sendJson(`/freelancer-pool/entries/${entry.id}`, "PATCH", body).catch(() => null);
		if (res === null) {
			toast.danger("Speichern fehlgeschlagen, die API ist nicht erreichbar.");
			return false;
		}
		if (!res.ok) {
			toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
			return false;
		}
		toast.success(done);
		load();
		return true;
	};
	const confirmDelete = async () => {
		const entry = pendingDelete;
		if (!entry) return;
		setDeleting(true);
		try {
			const res = await apiFetch(`/freelancer-pool/entries/${entry.id}`, { method: "DELETE" });
			if (!res.ok) {
				toast.danger(`Löschen fehlgeschlagen (HTTP ${res.status}).`);
				return;
			}
			toast.success(`Eintrag von ${entry.name} gelöscht.`);
			load();
		} catch {
			toast.danger("Löschen fehlgeschlagen, die API ist nicht erreichbar.");
		} finally {
			setDeleting(false);
			setPendingDelete(null);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: FILTERS.map((f) => /* @__PURE__ */ jsxs("button", {
					type: "button",
					className: `chip tds-tab chip--${filter === f.value ? "info" : "neutral"}`,
					"aria-pressed": filter === f.value,
					onClick: () => setFilter(f.value),
					children: [f.label, filter === f.value ? /* @__PURE__ */ jsx(TabIndicator, { group: "freelancer-pool-status" }) : null]
				}, f.value || "all"))
			}),
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: ["Suche", /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "search",
						value: search,
						onChange: (e) => setSearch(e.target.value),
						placeholder: "Name, E-Mail, Schwerpunkt, Ort …"
					})]
				})
			}),
			failed ? /* @__PURE__ */ jsx(Alert, { children: "Der Freelancer-Pool konnte nicht geladen werden." }) : null,
			entries === null ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : entries.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: failed ? "Keine Daten." : query ? "Keine Treffer." : "Keine Einträge."
			}) : /* @__PURE__ */ jsx(AnimatedList, {
				className: "tds-list",
				children: entries.map((entry) => /* @__PURE__ */ jsx(AnimatedItem, {
					className: "tds-list__row",
					children: /* @__PURE__ */ jsx(EntryCard, {
						entry,
						onStatus: (status) => void patch(entry, { status }, `${entry.name}: ${STATUS_LABELS[status]}.`),
						onNote: (note) => patch(entry, { note }, "Notiz gespeichert."),
						onDelete: () => setPendingDelete(entry)
					})
				}, entry.id))
			}),
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: pendingDelete !== null,
				title: `Eintrag von „${pendingDelete?.name ?? ""}“ löschen?`,
				message: "Der Eintrag wird endgültig entfernt. Das lässt sich nicht rückgängig machen.",
				confirmLabel: "Endgültig löschen",
				busy: deleting,
				onConfirm: () => void confirmDelete(),
				onCancel: () => setPendingDelete(null)
			})
		]
	});
}
function EntryCard({ entry, onStatus, onNote, onDelete }) {
	const [note, setNote] = useState(entry.note ?? "");
	const where = [entry.location, entry.work_mode ? WORK_MODE_LABELS[entry.work_mode] : null].filter(Boolean).join(" · ");
	return /* @__PURE__ */ jsxs("article", {
		className: "tds-stack tds-stack--tight w-full",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "tds-row",
				children: [
					/* @__PURE__ */ jsx("strong", { children: entry.name }),
					/* @__PURE__ */ jsx("span", {
						className: "chip chip--neutral",
						children: STATUS_LABELS[entry.status]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "text-xs opacity-60",
						children: ["eingetragen am ", formatDate(entry.created_at)]
					})
				]
			}),
			/* @__PURE__ */ jsx("p", { children: entry.skills }),
			where ? /* @__PURE__ */ jsx("p", {
				className: "text-xs opacity-60",
				children: where
			}) : null,
			/* @__PURE__ */ jsxs("p", {
				className: "tds-row",
				children: [/* @__PURE__ */ jsx("a", {
					href: `mailto:${entry.email}`,
					children: entry.email
				}), entry.phone ? /* @__PURE__ */ jsx("a", {
					href: `tel:${entry.phone.replace(/[^0-9+]/g, "")}`,
					children: entry.phone
				}) : null]
			}),
			entry.links.length > 0 ? /* @__PURE__ */ jsx("ul", {
				className: "tds-row",
				children: entry.links.map((url) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
					href: url,
					target: "_blank",
					rel: "noopener noreferrer",
					children: linkLabel(url)
				}) }, url))
			}) : null,
			entry.message ? /* @__PURE__ */ jsx("p", {
				className: "whitespace-pre-line",
				children: entry.message
			}) : null,
			/* @__PURE__ */ jsxs("p", {
				className: "text-xs opacity-60",
				children: [
					"Einwilligung am ",
					formatDate(entry.consent_at),
					" (Fassung ",
					entry.consent_version,
					")"
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row grow",
					children: ["Notiz", /* @__PURE__ */ jsx("textarea", {
						className: "field-boxed",
						rows: 2,
						value: note,
						onChange: (e) => setNote(e.target.value)
					})]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn",
					disabled: note === (entry.note ?? ""),
					onClick: () => void onNote(note),
					children: "Notiz speichern"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: ["Status", /* @__PURE__ */ jsx("select", {
						className: "field-boxed",
						value: entry.status,
						onChange: (e) => onStatus(e.target.value),
						children: Object.keys(STATUS_LABELS).map((s) => /* @__PURE__ */ jsx("option", {
							value: s,
							children: STATUS_LABELS[s]
						}, s))
					})]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-danger ml-auto",
					onClick: onDelete,
					children: "Löschen"
				})]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-freelancer-pool/pages/Index.astro
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Freelancer-Pool</h1></div>${renderComponent($$result, "PoolList", PoolList, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-freelancer-pool/islands/PoolList.tsx",
		"client:component-export": "default"
	})}</section>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-freelancer-pool/pages/Index.astro", void 0);
// node_modules/.tds-frontend/routes/freelancer_pool.astro
var freelancer_pool_exports = /* @__PURE__ */ __exportAll({
	default: () => $$FreelancerPool,
	file: () => $$file,
	url: () => void 0
});
var $$FreelancerPool = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Freelancer-Pool" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Index, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/freelancer_pool.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.tds-frontend/routes/freelancer_pool.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/freelancer_pool@_@astro
var page = () => freelancer_pool_exports;
export { page };
