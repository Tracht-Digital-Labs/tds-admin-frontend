import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { $ as createComponent, F as sendJson, J as parseDate, K as formatDateTime, N as describeFailure, T as Spinner, U as formatBytes, X as toast, Z as resolveChipVariant, j as apiFetch, t as $$Layout } from "./Layout_BXCyjUSg.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useCallback, useEffect, useState } from "react";
import { a as Presence, n as AnimatedList, t as AnimatedItem } from "./chunk-VY4YAQC3_19ijIUA_.mjs";
import { t as downloadBlob } from "./chunk-TIOFUDWJ_-vBa9IJu.mjs";
import { t as FileDropZone } from "./dropzone_D7-3NXRQ.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/Timestamp.tsx
/**
* A date with its time, or nothing when the API sent none. The API writes
* Berlin time without a zone, which `formatDateTime` reads as local time.
*/
function Timestamp({ value, label }) {
	if (!value || parseDate(value) === null) return null;
	return /* @__PURE__ */ jsxs("span", { children: [label ? `${label} ` : null, /* @__PURE__ */ jsx("time", {
		dateTime: value,
		children: formatDateTime(value)
	})] });
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/ticket.ts
/** The portal routes are scoped to the active company, the admin ones are not. */
var TICKET_PATHS = {
	customer: "/tickets",
	owner: "/admin/tickets"
};
var TYPE_LABELS = {
	question: "Frage",
	bug: "Fehler",
	feature: "Wunsch",
	other: "Sonstiges",
	contact: "Kontaktanfrage"
};
var PRIORITY_LABELS = {
	low: "Niedrig",
	normal: "Normal",
	high: "Hoch",
	urgent: "Dringend"
};
var SOURCE_LABELS = {
	portal: "Kundenportal",
	email: "E-Mail",
	contact: "Kontaktformular"
};
/** The best name a ticket carries for its sender; portal tickets may have none. */
function senderName(ticket) {
	return ticket.from_name || ticket.from_company || ticket.from_email || null;
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/TicketDetailView.tsx
/** One ticket: facts, description, attachments, thread and reply box. */
function TicketDetailView({ ticket, viewer, statusControl, backHref, onBack, onReload }) {
	const path = `${TICKET_PATHS[viewer]}/${ticket.id}`;
	const upload = async (file) => {
		const form = new FormData();
		form.append("file", file);
		const res = await apiFetch(`${path}/attachments`, {
			method: "POST",
			body: form
		}).catch(() => null);
		if (res === null || !res.ok) {
			toast.danger(describeFailure(res, "Upload fehlgeschlagen"));
			return;
		}
		toast.success(`„${file.name}“ hochgeladen.`);
		onReload();
	};
	return /* @__PURE__ */ jsxs("article", {
		className: "tds-stack tds-stack--loose",
		children: [
			/* @__PURE__ */ jsx("div", { children: backHref ? /* @__PURE__ */ jsx("a", {
				className: "btn btn-ghost",
				href: backHref,
				children: "← Zum Board"
			}) : /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-ghost",
				onClick: onBack,
				children: "← Zurück"
			}) }),
			/* @__PURE__ */ jsxs("header", {
				className: "tds-row tds-row--between",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-semibold",
					children: ticket.subject
				}), /* @__PURE__ */ jsx("span", {
					className: `chip ${resolveChipVariant(ticket.status_color)}`,
					children: ticket.status_name
				})]
			}),
			ticket.customer_action_required ? /* @__PURE__ */ jsx(ActionNote, {
				note: ticket.customer_action_note,
				viewer
			}) : null,
			/* @__PURE__ */ jsx(Facts, {
				ticket,
				viewer
			}),
			statusControl,
			/* @__PURE__ */ jsxs("section", {
				className: "tds-stack tds-stack--tight",
				children: [/* @__PURE__ */ jsx("h3", {
					className: "font-semibold",
					children: "Beschreibung"
				}), /* @__PURE__ */ jsx("p", {
					className: "whitespace-pre-wrap break-words",
					children: ticket.description
				})]
			}),
			ticket.attachments.length > 0 ? /* @__PURE__ */ jsx(Attachments, {
				path,
				attachments: ticket.attachments
			}) : null,
			/* @__PURE__ */ jsxs("section", {
				className: "tds-stack",
				children: [
					/* @__PURE__ */ jsx("h3", {
						className: "font-semibold",
						children: "Verlauf"
					}),
					ticket.comments.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "tds-empty",
						children: "Noch keine Antworten."
					}) : null,
					/* @__PURE__ */ jsx(Thread, {
						comments: ticket.comments,
						viewer,
						customer: senderName(ticket) ?? "Kunde"
					})
				]
			}),
			/* @__PURE__ */ jsx(ReplyBox, {
				path,
				viewer,
				onSent: onReload
			}),
			/* @__PURE__ */ jsx(FileDropZone, {
				label: "Datei anhängen",
				hint: "oder hierher ziehen",
				activeLabel: "Loslassen zum Anhängen",
				onFiles: ([file]) => {
					if (file) upload(file);
				}
			})
		]
	});
}
function ActionNote({ note, viewer }) {
	if (viewer === "owner") return /* @__PURE__ */ jsxs(Alert, {
		tone: "warning",
		children: ["Wartet auf den Kunden", note ? `: ${note}` : "."]
	});
	return /* @__PURE__ */ jsxs(Alert, {
		tone: "warning",
		children: [
			/* @__PURE__ */ jsx("strong", { children: "Aktion erforderlich:" }),
			" ",
			/* @__PURE__ */ jsx("span", { children: note ?? "Bitte antworten Sie." })
		]
	});
}
function Facts({ ticket, viewer }) {
	return /* @__PURE__ */ jsxs("dl", {
		className: "tds-card grid gap-x-6 gap-y-3 p-4 sm:grid-cols-2 lg:grid-cols-3",
		children: [
			/* @__PURE__ */ jsxs(Fact, {
				label: "Ticket",
				children: ["#", ticket.id]
			}),
			/* @__PURE__ */ jsx(Fact, {
				label: "Typ",
				children: ticket.type ? TYPE_LABELS[ticket.type] ?? ticket.type : null
			}),
			/* @__PURE__ */ jsx(Fact, {
				label: "Priorität",
				children: PRIORITY_LABELS[ticket.priority] ?? ticket.priority
			}),
			viewer === "owner" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
				/* @__PURE__ */ jsx(Fact, {
					label: "Name",
					children: ticket.from_name
				}),
				/* @__PURE__ */ jsx(Fact, {
					label: "Firma",
					children: ticket.from_company
				}),
				/* @__PURE__ */ jsx(Fact, {
					label: "E-Mail",
					children: ticket.from_email ? /* @__PURE__ */ jsx("a", {
						className: "underline",
						href: `mailto:${ticket.from_email}`,
						children: ticket.from_email
					}) : null
				}),
				/* @__PURE__ */ jsx(Fact, {
					label: "Eingang über",
					children: ticket.source ? SOURCE_LABELS[ticket.source] ?? ticket.source : null
				})
			] }) : null,
			/* @__PURE__ */ jsx(Fact, {
				label: "Erstellt",
				children: ticket.created_at ? /* @__PURE__ */ jsx(Timestamp, { value: ticket.created_at }) : null
			}),
			/* @__PURE__ */ jsx(Fact, {
				label: "Aktualisiert",
				children: ticket.updated_at ? /* @__PURE__ */ jsx(Timestamp, { value: ticket.updated_at }) : null
			})
		]
	});
}
/** A labelled value; a value the ticket does not carry takes no space. */
function Fact({ label, children }) {
	if (!children) return null;
	return /* @__PURE__ */ jsxs("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ jsx("dt", {
			className: "marginalia",
			children: label
		}), /* @__PURE__ */ jsx("dd", {
			className: "m-0 break-words",
			children
		})]
	});
}
/**
* Downloads go through `apiFetch`, not a plain link: a link cannot send the
* active company, so a member of several companies got a 404 for the file.
*/
function Attachments({ path, attachments }) {
	const download = async (attachment) => {
		const res = await apiFetch(`${path}/attachments/${attachment.id}`).catch(() => null);
		if (res === null || !res.ok) {
			toast.danger(describeFailure(res, "Anhang konnte nicht geladen werden"));
			return;
		}
		downloadBlob(await res.blob(), attachment.filename);
	};
	return /* @__PURE__ */ jsxs("section", {
		className: "tds-stack tds-stack--tight",
		children: [/* @__PURE__ */ jsx("h3", {
			className: "font-semibold",
			children: "Anhänge"
		}), /* @__PURE__ */ jsx(AnimatedList, {
			className: "tds-list",
			children: attachments.map((a) => /* @__PURE__ */ jsxs(AnimatedItem, {
				className: "tds-list__row",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("strong", { children: a.filename }), /* @__PURE__ */ jsxs("span", {
					className: "marginalia flex flex-wrap gap-x-5 gap-y-1",
					children: [/* @__PURE__ */ jsx("span", { children: formatBytes(a.size_bytes) }), /* @__PURE__ */ jsx(Timestamp, { value: a.created_at })]
				})] }), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					"aria-label": `${a.filename} herunterladen`,
					onClick: () => void download(a),
					children: "Herunterladen"
				})]
			}, a.id))
		})]
	});
}
/**
* The conversation. The reader's own side is right-aligned (`--own`), so the
* same comment sits on opposite sides in the portal and in the admin panel.
*/
function Thread({ comments, viewer, customer }) {
	const customerLabel = viewer === "customer" ? "Sie" : customer;
	return /* @__PURE__ */ jsx(AnimatedList, {
		as: "ol",
		className: "tds-thread",
		children: comments.map((c) => /* @__PURE__ */ jsxs(AnimatedItem, {
			className: `tds-thread__item ${c.author_type === viewer ? "tds-thread__item--own" : "tds-thread__item--other"}`,
			children: [/* @__PURE__ */ jsxs("header", {
				className: "tds-row marginalia",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "tds-thread__author",
						children: c.author_type === "owner" ? "Support" : customerLabel
					}),
					/* @__PURE__ */ jsx(Timestamp, { value: c.created_at }),
					c.is_internal ? /* @__PURE__ */ jsx("span", {
						className: "chip chip--warning",
						children: "Intern"
					}) : null
				]
			}), /* @__PURE__ */ jsx("p", {
				className: "whitespace-pre-wrap",
				children: c.body
			})]
		}, c.id))
	});
}
function ReplyBox({ path, viewer, onSent }) {
	const [reply, setReply] = useState("");
	const [internal, setInternal] = useState(false);
	const [sending, setSending] = useState(false);
	const send = async () => {
		const body = reply.trim();
		if (body === "") return;
		setSending(true);
		const payload = viewer === "owner" ? {
			body,
			is_internal: internal
		} : { body };
		const res = await sendJson(`${path}/comments`, "POST", payload).catch(() => null);
		setSending(false);
		if (res === null || !res.ok) {
			toast.danger(describeFailure(res, internal ? "Notiz konnte nicht gespeichert werden" : "Antwort konnte nicht gesendet werden"));
			return;
		}
		setReply("");
		onSent();
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-compose",
		children: [
			/* @__PURE__ */ jsx("textarea", {
				className: "field-boxed",
				value: reply,
				onChange: (e) => setReply(e.target.value),
				placeholder: internal ? "Interne Notiz schreiben …" : "Antwort schreiben …",
				"aria-label": internal ? "Interne Notiz" : "Antwort",
				rows: 4
			}),
			viewer === "owner" ? /* @__PURE__ */ jsxs("label", {
				className: "tds-row",
				children: [/* @__PURE__ */ jsx("input", {
					type: "checkbox",
					checked: internal,
					onChange: (e) => setInternal(e.target.checked)
				}), "Interne Notiz, für den Kunden nicht sichtbar"]
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: "tds-compose__actions",
				children: /* @__PURE__ */ jsxs("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: send,
					disabled: sending || reply.trim() === "",
					"aria-busy": sending,
					children: [sending ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : null, internal ? "Notiz speichern" : "Senden"]
				})
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/TicketListRow.tsx
/**
* One ticket in a list: subject and status on the first line, the facts for
* triage on the second, the button that opens it on the right. `sender` is set by the admin board only.
*
* `status_color` is whatever an admin typed into the status registry.
* `resolveChipVariant` maps the known aliases and falls back to `neutral`, so
* the class always exists; interpolating the raw value would not.
*/
function TicketListRow({ ticket: t, sender, actionLabel, onOpen }) {
	return /* @__PURE__ */ jsxs(AnimatedItem, {
		className: "tds-list__row",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "tds-stack tds-stack--tight",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "tds-row",
				children: [
					/* @__PURE__ */ jsx("strong", { children: t.subject }),
					/* @__PURE__ */ jsx("span", {
						className: `chip ${resolveChipVariant(t.status_color)}`,
						children: t.status_name
					}),
					t.customer_action_required ? /* @__PURE__ */ jsx("span", {
						className: "chip chip--warning",
						children: actionLabel
					}) : null
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "marginalia flex flex-wrap gap-x-5 gap-y-1",
				children: [
					/* @__PURE__ */ jsxs("span", { children: ["#", t.id] }),
					sender ? /* @__PURE__ */ jsx("span", { children: sender }) : null,
					t.type ? /* @__PURE__ */ jsx("span", { children: TYPE_LABELS[t.type] ?? t.type }) : null,
					/* @__PURE__ */ jsxs("span", { children: ["Priorität ", PRIORITY_LABELS[t.priority] ?? t.priority] }),
					/* @__PURE__ */ jsx(Timestamp, {
						label: "Erstellt",
						value: t.created_at
					}),
					/* @__PURE__ */ jsx(Timestamp, {
						label: "Aktualisiert",
						value: t.updated_at
					})
				]
			})]
		}), /* @__PURE__ */ jsx("button", {
			type: "button",
			className: "btn btn-ghost",
			"aria-label": `${t.subject} öffnen`,
			onClick: onOpen,
			children: "Öffnen"
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/linkedTicket.ts
/** The ticket a link names (`/tickets?id=42`), or null. */
function linkedTicketId() {
	const id = Number(new URLSearchParams(window.location.search).get("id"));
	return Number.isInteger(id) && id > 0 ? id : null;
}
/** The board links its cards with `from=board`, so "back" returns there. */
function openedFromBoard() {
	return new URLSearchParams(window.location.search).get("from") === "board";
}
/** Drops the link's parameters once the ticket is closed, so a reload shows the list. */
function clearTicketLink() {
	if (window.location.search === "") return;
	window.history.replaceState(window.history.state, "", window.location.pathname);
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/useTicketDetail.ts
/** The opened ticket of a board, and how to open, reload and close it. */
function useTicketDetail(viewer) {
	const [detail, setDetail] = useState(null);
	const open = async (id) => {
		const res = await apiFetch(`${TICKET_PATHS[viewer]}/${id}`).catch(() => null);
		if (res === null || !res.ok) {
			toast.danger(describeFailure(res, "Ticket konnte nicht geöffnet werden"));
			return;
		}
		setDetail(await res.json());
	};
	return {
		detail,
		open,
		close: () => setDetail(null)
	};
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/AdminTicketBoard.tsx
/**
* The admin panel's ticket board: every ticket of every company, including the
* contact-form and email ones that belong to none.
*
* It must not use the portal's `/tickets` routes: those are scoped to the
* active company, so an admin without one saw an empty board.
*/
function AdminTicketBoard() {
	const [tickets, setTickets] = useState(null);
	const [failure, setFailure] = useState(null);
	const { detail, open, close } = useTicketDetail("owner");
	const loadList = useCallback(async () => {
		const res = await apiFetch("/admin/tickets").catch(() => null);
		if (res === null || !res.ok) {
			setFailure(describeFailure(res, "Tickets konnten nicht geladen werden", { adminOnly: true }));
			return;
		}
		const data = await res.json();
		setFailure(null);
		setTickets(data.tickets ?? []);
	}, []);
	useEffect(() => {
		loadList();
	}, [loadList]);
	useEffect(() => {
		const id = linkedTicketId();
		if (id !== null) open(id);
	}, []);
	const board = /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [/* @__PURE__ */ jsx(Alert, { children: failure }), tickets === null ? failure ? null : /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : tickets.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "tds-empty",
			children: "Keine Tickets vorhanden."
		}) : /* @__PURE__ */ jsx(AnimatedList, {
			className: "tds-list",
			children: tickets.map((t) => /* @__PURE__ */ jsx(TicketListRow, {
				ticket: t,
				sender: senderName(t),
				actionLabel: "Wartet auf Kunden",
				onOpen: () => void open(t.id)
			}, t.id))
		})]
	});
	return /* @__PURE__ */ jsx(Presence, {
		view: detail ? `ticket-${detail.id}` : "board",
		children: detail ? /* @__PURE__ */ jsx(TicketDetailView, {
			ticket: detail,
			viewer: "owner",
			statusControl: /* @__PURE__ */ jsx(StatusForm, {
				ticket: detail,
				onChanged: () => void open(detail.id)
			}),
			backHref: openedFromBoard() ? "/board" : void 0,
			onBack: () => {
				close();
				clearTicketLink();
				loadList();
			},
			onReload: () => void open(detail.id)
		}) : board
	});
}
/**
* Moves the ticket to another status. Saved with a button instead of on
* selection, because a status change can send the customer an email.
*/
function StatusForm({ ticket, onChanged }) {
	const [statuses, setStatuses] = useState([]);
	const [selected, setSelected] = useState(ticket.status_id);
	const [failure, setFailure] = useState(null);
	const [saving, setSaving] = useState(false);
	useEffect(() => {
		(async () => {
			const res = await apiFetch("/admin/ticket-statuses").catch(() => null);
			if (res === null || !res.ok) {
				setFailure(describeFailure(res, "Statusliste konnte nicht geladen werden"));
				return;
			}
			setStatuses((await res.json()).statuses ?? []);
		})();
	}, []);
	const save = async () => {
		setSaving(true);
		const res = await sendJson(`/admin/tickets/${ticket.id}`, "PATCH", { status_id: selected }).catch(() => null);
		setSaving(false);
		if (res === null || !res.ok) {
			toast.danger(describeFailure(res, "Status konnte nicht geändert werden"));
			return;
		}
		toast.success("Status geändert.");
		onChanged();
	};
	if (failure) return /* @__PURE__ */ jsx(Alert, { children: failure });
	if (statuses.length === 0) return null;
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-end gap-3",
		children: [/* @__PURE__ */ jsxs("label", {
			className: "tds-field-row",
			children: ["Status ändern", /* @__PURE__ */ jsx("select", {
				className: "field-boxed",
				value: selected,
				onChange: (e) => setSelected(Number(e.target.value)),
				children: statuses.map((s) => /* @__PURE__ */ jsx("option", {
					value: s.id,
					children: s.name
				}, s.id))
			})]
		}), /* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "btn btn-ghost",
			onClick: save,
			disabled: saving || selected === ticket.status_id,
			"aria-busy": saving,
			children: [saving ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : null, "Status speichern"]
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/pages/Index.astro
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Support-Tickets</h1></div>${renderTemplate`${renderComponent($$result, "AdminTicketBoard", AdminTicketBoard, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/AdminTicketBoard.tsx",
		"client:component-export": "default"
	})}`}</section>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-support-tickets/pages/Index.astro", void 0);
// node_modules/.tds-frontend/routes/tickets.astro
var tickets_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Tickets,
	file: () => $$file,
	url: () => void 0
});
var $$Tickets = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Tickets" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Index, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/tickets.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.tds-frontend/routes/tickets.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/tickets@_@astro
var page = () => tickets_exports;
export { page };
