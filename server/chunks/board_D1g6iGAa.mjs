import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { A as apiFetch, M as describeFailure, P as sendJson, Q as createComponent, Y as toast, t as $$Layout, w as Spinner, x as Segmented } from "./Layout_BzWuQkVx.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useCallback, useEffect, useRef, useState } from "react";
import { t as Timestamp } from "./Timestamp_C64hZGZt.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-ext-contact-tickets/islands/cards.ts
var STAGES = [
	{
		id: "backlog",
		label: "Backlog"
	},
	{
		id: "open",
		label: "Offen"
	},
	{
		id: "in_progress",
		label: "In Bearbeitung"
	},
	{
		id: "waiting",
		label: "Wartet"
	},
	{
		id: "done",
		label: "Erledigt"
	}
];
/** Spam has no column: it is not work. */
var STAGE_BY_CONTACT_STATUS = {
	backlog: "backlog",
	new: "open",
	in_progress: "in_progress",
	waiting: "waiting",
	handled: "done"
};
var CONTACT_STATUS_BY_STAGE = {
	backlog: "backlog",
	open: "new",
	in_progress: "in_progress",
	waiting: "waiting",
	done: "handled"
};
/**
* Smaller stands higher. A card nobody moved sorts by age, newest first, on the
* same scale as the moved ones, so a new request needs no position to appear at
* the top.
*/
function positionOf(record) {
	if (record.board_position != null) return Number(record.board_position);
	return -Date.parse(`${record.created_at.replace(" ", "T")}Z`) / 1e3;
}
function ticketCard(t) {
	return {
		key: `ticket-${t.id}`,
		kind: "ticket",
		id: t.id,
		title: t.subject,
		sender: [t.from_name, t.from_company].filter(Boolean).join(", ") || t.from_email || "",
		priority: t.priority,
		createdAt: t.created_at,
		stage: t.stage,
		position: positionOf(t),
		href: `/tickets?id=${t.id}&from=board`
	};
}
/** A request as a card, or null when its status has no column. */
function contactCard(m) {
	const stage = STAGE_BY_CONTACT_STATUS[m.status];
	if (stage === void 0) return null;
	return {
		key: `contact-${m.id}`,
		kind: "contact",
		id: m.id,
		title: m.subject || m.excerpt || "Ohne Betreff",
		sender: [m.name, m.company].filter(Boolean).join(", "),
		priority: null,
		createdAt: m.created_at,
		stage,
		position: positionOf(m),
		href: `/kontakt?id=${m.id}&from=board`
	};
}
function columnCards(cards, stage) {
	return cards.filter((c) => c.stage === stage).sort((a, b) => a.position - b.position || a.key.localeCompare(b.key));
}
/**
* The position that puts `moved` at the anchor. It is measured against every
* card of the column, including ones a filter hides, so a move in a filtered
* view does not jump over them.
*/
function positionAt(cards, moved, stage, anchor) {
	const column = columnCards(cards, stage).filter((c) => c.key !== moved.key);
	const at = anchor === null ? -1 : column.findIndex((c) => c.key === anchor.key);
	const index = at === -1 ? 0 : anchor.side === "before" ? at : at + 1;
	const above = column[index - 1];
	const below = column[index];
	if (above && below) return (above.position + below.position) / 2;
	if (above) return above.position + 1;
	if (below) return below.position - 1;
	return moved.position;
}
/** Whether the anchor names the place the card already has. */
function isSamePlace(cards, moved, stage, anchor) {
	if (moved.stage !== stage) return false;
	if (anchor === null || anchor.key === moved.key) return true;
	const column = columnCards(cards, stage);
	const own = column.findIndex((c) => c.key === moved.key);
	const target = column.findIndex((c) => c.key === anchor.key);
	return anchor.side === "before" ? target === own + 1 : target === own - 1;
}
function matches(card, query) {
	const q = query.trim().toLowerCase();
	return q === "" || `${card.title} ${card.sender} #${card.id}`.toLowerCase().includes(q);
}
// node_modules/@tracht-digital-labs/tds-ext-contact-tickets/islands/useBoard.ts
/** Handled requests the board shows; older ones stay in the inbox. */
var HANDLED_LIMIT = 100;
async function read(path, field, action) {
	const res = await apiFetch(path).catch(() => null);
	if (res === null || !res.ok) return {
		rows: [],
		failure: describeFailure(res, action)
	};
	return {
		rows: (await res.json())[field] ?? [],
		failure: null
	};
}
/** Loads tickets and contact requests as cards and saves every move. */
function useBoard() {
	const [cards, setCards] = useState(null);
	const [statuses, setStatuses] = useState([]);
	const [failures, setFailures] = useState([]);
	const [saving, setSaving] = useState(/* @__PURE__ */ new Set());
	const moves = useRef({
		started: 0,
		open: 0
	});
	const load = useCallback(async () => {
		const before = moves.current.started;
		const [tickets, registry, open, handled] = await Promise.all([
			read("/admin/tickets", "tickets", "Tickets konnten nicht geladen werden"),
			read("/admin/ticket-statuses", "statuses", "Ticket-Status konnten nicht geladen werden"),
			read("/contact/messages?status=open&limit=500", "messages", "Kontaktanfragen konnten nicht geladen werden"),
			read(`/contact/messages?status=handled&limit=${HANDLED_LIMIT}`, "messages", "Erledigte Kontaktanfragen konnten nicht geladen werden")
		]);
		if (moves.current.open > 0 || moves.current.started !== before) return;
		setFailures([
			tickets,
			registry,
			open,
			handled
		].flatMap((r) => r.failure ?? []));
		setStatuses(registry.rows);
		setCards([...tickets.rows.map(ticketCard), ...[...open.rows, ...handled.rows].flatMap((m) => contactCard(m) ?? [])]);
	}, []);
	useEffect(() => {
		load();
		const onVisible = () => {
			if (document.visibilityState === "visible") load();
		};
		const onNotification = () => void load();
		document.addEventListener("visibilitychange", onVisible);
		window.addEventListener("tds:notification", onNotification);
		return () => {
			document.removeEventListener("visibilitychange", onVisible);
			window.removeEventListener("tds:notification", onNotification);
		};
	}, [load]);
	const move = async (card, stage, anchor) => {
		if (cards === null || saving.has(card.key) || isSamePlace(cards, card, stage, anchor)) return;
		const status = statuses.find((s) => s.stage === stage);
		if (card.kind === "ticket" && card.stage !== stage && status === void 0) {
			toast.danger("Für diese Spalte ist kein Ticket-Status angelegt.");
			return;
		}
		const position = positionAt(cards, card, stage, anchor);
		const place = (stageNow, positionNow) => setCards((all) => all?.map((c) => c.key === card.key ? {
			...c,
			stage: stageNow,
			position: positionNow
		} : c) ?? null);
		moves.current.started += 1;
		moves.current.open += 1;
		setSaving((keys) => new Set(keys).add(card.key));
		place(stage, position);
		const res = await (card.kind === "ticket" ? sendJson(`/admin/tickets/${card.id}`, "PATCH", {
			board_position: position,
			...card.stage === stage ? {} : {
				status_id: status.id,
				notify: false
			}
		}) : sendJson(`/contact/messages/${card.id}`, "PATCH", {
			status: CONTACT_STATUS_BY_STAGE[stage],
			board_position: position
		})).catch(() => null);
		moves.current.open -= 1;
		setSaving((keys) => new Set([...keys].filter((k) => k !== card.key)));
		if (res === null || !res.ok) {
			place(card.stage, card.position);
			toast.danger(describeFailure(res, `„${card.title}“ konnte nicht verschoben werden`));
		}
	};
	return {
		cards,
		failures,
		saving,
		move
	};
}
// node_modules/@tracht-digital-labs/tds-ext-contact-tickets/islands/KanbanBoard.tsx
/** Finished cards shown before "Alle anzeigen". */
var DONE_LIMIT = 15;
var KIND_LABELS = {
	ticket: "Ticket",
	contact: "Kontaktanfrage"
};
var URGENCY = {
	high: {
		label: "Hoch",
		chip: "chip chip--warning"
	},
	urgent: {
		label: "Dringend",
		chip: "chip chip--danger"
	}
};
/**
* Tickets and contact requests on one board. Cards move by drag and drop or,
* for touch and keyboard, with the select on each card.
*/
function KanbanBoard() {
	const { cards, failures, saving, move } = useBoard();
	const [kind, setKind] = useState("all");
	const [query, setQuery] = useState("");
	const [allDone, setAllDone] = useState(false);
	const [dragged, setDragged] = useState(null);
	const [target, setTarget] = useState(null);
	const endDrag = () => {
		setDragged(null);
		setTarget(null);
	};
	const drop = (event) => {
		event.preventDefault();
		if (dragged && target) move(dragged, target.stage, target.anchor);
		endDrag();
	};
	if (cards === null) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	const visible = cards.filter((c) => (kind === "all" || c.kind === kind) && matches(c, query));
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx(Segmented, {
					label: "Anzeigen",
					value: kind,
					onChange: setKind,
					options: [
						["all", "Alle"],
						["ticket", "Tickets"],
						["contact", "Kontaktanfragen"]
					]
				}), /* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: ["Suche", /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Titel, Name, Nr."
					})]
				})]
			}),
			failures.map((failure) => /* @__PURE__ */ jsx(Alert, { children: failure }, failure)),
			/* @__PURE__ */ jsx("p", {
				className: "marginalia m-0",
				children: "Beim Verschieben geht keine E-Mail an den Kunden."
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex min-h-[60vh] gap-3 overflow-x-auto pb-4",
				children: STAGES.map(({ id: stage, label }) => {
					const column = columnCards(visible, stage);
					const shown = stage === "done" && !allDone ? column.slice(0, DONE_LIMIT) : column;
					const last = shown.filter((c) => c.key !== dragged?.key).at(-1);
					const columnTarget = {
						stage,
						anchor: last ? {
							key: last.key,
							side: "after"
						} : null
					};
					const isTarget = target?.stage === stage;
					return /* @__PURE__ */ jsxs("section", {
						"aria-label": label,
						className: `tds-stack tds-stack--tight w-72 shrink-0 rounded-lg xl:w-auto xl:min-w-56 xl:flex-1 bg-[var(--tds-hover-wash)] p-2 ${isTarget ? "outline-2 -outline-offset-2 outline-dashed outline-[var(--tds-panel-accent)]" : ""}`,
						onDragOver: (e) => {
							if (!dragged) return;
							e.preventDefault();
							setTarget(columnTarget);
						},
						onDrop: drop,
						children: [
							/* @__PURE__ */ jsxs("h2", {
								className: "tds-row tds-row--between m-0 px-1 text-base font-semibold",
								children: [label, /* @__PURE__ */ jsx("span", {
									className: "chip chip--neutral",
									children: column.length
								})]
							}),
							column.length === 0 ? /* @__PURE__ */ jsx("p", {
								className: "marginalia m-0 px-1",
								children: "Keine Karten"
							}) : null,
							/* @__PURE__ */ jsx("ul", {
								className: "m-0 flex list-none flex-col gap-2 p-0",
								children: shown.map((card) => /* @__PURE__ */ jsx(BoardCard, {
									card,
									busy: saving.has(card.key),
									faded: dragged?.key === card.key,
									marker: isTarget && target.anchor?.key === card.key ? target.anchor.side : null,
									onDragStart: () => setDragged(card),
									onDragEnd: endDrag,
									onDragOver: (side) => {
										if (dragged) setTarget({
											stage,
											anchor: {
												key: card.key,
												side
											}
										});
									},
									onMove: (to) => {
										const first = columnCards(cards, to)[0];
										move(card, to, first ? {
											key: first.key,
											side: "before"
										} : null);
									}
								}, card.key))
							}),
							column.length > shown.length ? /* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "btn btn-ghost",
								onClick: () => setAllDone(true),
								children: [
									"Alle ",
									column.length,
									" anzeigen"
								]
							}) : null
						]
					}, stage);
				})
			})
		]
	});
}
function BoardCard({ card, busy, faded, marker, onDragStart, onDragEnd, onDragOver, onMove }) {
	const urgency = card.priority ? URGENCY[card.priority] : void 0;
	return /* @__PURE__ */ jsxs("li", {
		className: `tds-card tds-stack tds-stack--tight relative cursor-grab p-3 ${faded ? "opacity-50" : ""}`,
		draggable: !busy,
		"aria-busy": busy,
		onDragStart: (e) => {
			e.dataTransfer.setData("text/plain", card.title);
			e.dataTransfer.effectAllowed = "move";
			onDragStart();
		},
		onDragEnd,
		onDragOver: (e) => {
			e.preventDefault();
			e.stopPropagation();
			const box = e.currentTarget.getBoundingClientRect();
			onDragOver(e.clientY < box.top + box.height / 2 ? "before" : "after");
		},
		children: [
			marker ? /* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: `absolute inset-x-0 h-1 rounded-full bg-[var(--tds-panel-accent)] ${marker === "before" ? "-top-1.5" : "-bottom-1.5"}`
			}) : null,
			/* @__PURE__ */ jsxs("span", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsx("span", {
					className: card.kind === "ticket" ? "chip chip--info" : "chip chip--neutral",
					children: KIND_LABELS[card.kind]
				}), urgency ? /* @__PURE__ */ jsx("span", {
					className: urgency.chip,
					children: urgency.label
				}) : null]
			}),
			/* @__PURE__ */ jsx("a", {
				className: "line-clamp-3 break-words font-semibold",
				href: card.href,
				draggable: false,
				children: card.title
			}),
			/* @__PURE__ */ jsxs("span", {
				className: "marginalia flex flex-wrap gap-x-3 gap-y-1",
				children: [
					/* @__PURE__ */ jsxs("span", { children: ["#", card.id] }),
					card.sender ? /* @__PURE__ */ jsx("span", {
						className: "break-words",
						children: card.sender
					}) : null,
					/* @__PURE__ */ jsx(Timestamp, { value: card.createdAt })
				]
			}),
			/* @__PURE__ */ jsx("select", {
				className: "field-boxed w-full",
				"aria-label": `„${card.title}“ verschieben`,
				value: card.stage,
				disabled: busy,
				onChange: (e) => onMove(e.target.value),
				children: STAGES.map((s) => /* @__PURE__ */ jsx("option", {
					value: s.id,
					children: s.label
				}, s.id))
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-contact-tickets/pages/Board.astro
var $$Board$1 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Board</h1></div>${renderComponent($$result, "KanbanBoard", KanbanBoard, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-contact-tickets/islands/KanbanBoard.tsx",
		"client:component-export": "default"
	})}</section>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-contact-tickets/pages/Board.astro", void 0);
// node_modules/.tds-frontend/routes/board.astro
var board_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Board,
	file: () => $$file,
	url: () => void 0
});
var $$Board = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Board" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Board$1, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/board.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.tds-frontend/routes/board.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/board@_@astro
var page = () => board_exports;
export { page };
