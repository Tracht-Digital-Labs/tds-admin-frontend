import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { $ as createComponent, N as describeFailure, T as Spinner, X as toast, b as FormAlert, l as API_BASE, p as frontendFetch, t as $$Layout, y as ConfirmDialog } from "./Layout_BXCyjUSg.mjs";
import { useCallback, useEffect, useState } from "react";
import { a as berlinSeconds, c as showTime, i as ago, l as toBerlinInput, n as MINUTE_STEPS, o as describeSchedule, r as WEEKDAYS, s as parseSchedule, t as EMPTY_SCHEDULE, u as toCron } from "./schedule_DNF5eoyS.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/JobsAdmin.tsx
var ENDPOINT = `${API_BASE}/admin/jobs`;
var TICK_URL = `${API_BASE}/jobs/tick`;
/** An outside caller comes every minute or so; quiet for longer, it is gone. */
var EXTERN_STALE = 3600;
var send = (url, method, body) => frontendFetch(url, {
	method,
	...body === void 0 ? {} : {
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body)
	}
}).catch(() => null);
async function failure(res, what) {
	const said = await res?.json().catch(() => null);
	return res && res.status < 500 && said?.error && said.error !== "Forbidden" ? said.error : describeFailure(res, what, { adminOnly: true });
}
/** *Zeitpläne*: what the backend does by itself, when, and how it went. */
function JobsAdmin() {
	const [data, setData] = useState(null);
	const [error, setError] = useState(null);
	const [editing, setEditing] = useState(null);
	const [removing, setRemoving] = useState(null);
	const [busy, setBusy] = useState(null);
	const load = useCallback(async () => {
		const res = await frontendFetch(ENDPOINT).catch(() => null);
		if (!res?.ok) {
			setError(describeFailure(res, "Zeitpläne konnten nicht geladen werden", { adminOnly: true }));
			return;
		}
		setError(null);
		setData(await res.json());
	}, []);
	useEffect(() => void load(), [load]);
	const act = async (job, request, done, failed) => {
		setBusy(job.id);
		const res = await request();
		if (res?.ok) toast.success(done);
		else toast.danger(await failure(res, failed));
		await load();
		setBusy(null);
	};
	if (error) return /* @__PURE__ */ jsx(FormAlert, { message: error });
	if (!data) return /* @__PURE__ */ jsx(Spinner, {});
	const toggle = (job) => {
		if (job.schedule === "" && !job.enabled) return setEditing(job);
		act(job, () => send(`${ENDPOINT}/${job.id}`, "PUT", {
			title: job.title,
			url: job.url,
			schedule: job.schedule === job.defaultSchedule ? null : job.schedule,
			enabled: !job.enabled
		}), job.enabled ? `„${job.title}“ ist ausgeschaltet.` : `„${job.title}“ ist eingeschaltet.`, "Nicht gespeichert");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx(Heartbeat, { ...data }),
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar justify-end",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => setEditing("new"),
					children: "Neuer Zeitplan"
				})
			}),
			editing === "new" ? /* @__PURE__ */ jsx(JobForm, {
				job: null,
				onClose: () => setEditing(null),
				onSaved: load
			}) : null,
			/* @__PURE__ */ jsx("ul", {
				className: "tds-list",
				children: data.jobs.map((job) => /* @__PURE__ */ jsxs("li", {
					className: "tds-list__row flex-wrap",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "min-w-0 flex-1 basis-72",
							children: [
								/* @__PURE__ */ jsxs("p", {
									className: "font-semibold",
									children: [
										job.title,
										" ",
										job.enabled ? null : /* @__PURE__ */ jsx("span", {
											className: "status-pill status-pill--muted",
											children: "Ausgeschaltet"
										})
									]
								}),
								job.description || job.url ? /* @__PURE__ */ jsx("p", {
									className: "marginalia break-words",
									children: job.description || job.url
								}) : null,
								/* @__PURE__ */ jsxs("p", {
									className: "marginalia",
									children: [describeSchedule(job.schedule), job.enabled && job.nextRun !== null ? `, nächster Lauf ${showTime(job.nextRun)}` : null]
								}),
								/* @__PURE__ */ jsx(LastRun, { job })
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "tds-toolbar ml-auto",
							children: [
								/* @__PURE__ */ jsx("button", {
									type: "button",
									className: "btn btn-ghost",
									"aria-label": `${job.title}: Jetzt ausführen`,
									disabled: busy !== null || job.running,
									onClick: () => void act(job, () => send(`${ENDPOINT}/${job.id}/run`, "POST"), `„${job.title}“ ist gelaufen.`, "Nicht ausgeführt"),
									children: busy === job.id ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Jetzt ausführen"
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									className: "btn btn-ghost",
									"aria-label": `${job.title}: Bearbeiten`,
									onClick: () => setEditing(job),
									children: "Bearbeiten"
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									className: "btn btn-ghost",
									"aria-label": `${job.title}: ${job.enabled ? "Ausschalten" : "Einschalten"}`,
									disabled: busy !== null,
									onClick: () => toggle(job),
									children: job.enabled ? "Ausschalten" : "Einschalten"
								}),
								job.custom ? /* @__PURE__ */ jsx("button", {
									type: "button",
									className: "btn btn-danger",
									"aria-label": `${job.title}: Löschen`,
									onClick: () => setRemoving(job),
									children: "Löschen"
								}) : null
							]
						}),
						editing !== "new" && editing?.id === job.id ? /* @__PURE__ */ jsx("div", {
							className: "basis-full",
							children: /* @__PURE__ */ jsx(JobForm, {
								job,
								onClose: () => setEditing(null),
								onSaved: load
							})
						}) : null
					]
				}, job.id))
			}),
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: removing !== null,
				title: `Zeitplan „${removing?.title ?? ""}“ löschen?`,
				message: "Das lässt sich nicht rückgängig machen.",
				busy: busy !== null,
				onConfirm: () => {
					const job = removing;
					if (job) act(job, () => send(`${ENDPOINT}/${job.id}`, "DELETE"), "Zeitplan gelöscht.", "Nicht gelöscht").then(() => setRemoving(null));
				},
				onCancel: () => setRemoving(null)
			})
		]
	});
}
function LastRun({ job }) {
	if (job.running) return /* @__PURE__ */ jsx("p", {
		className: "marginalia",
		children: "Läuft gerade."
	});
	if (job.lastStarted === null) return /* @__PURE__ */ jsx("p", {
		className: "marginalia",
		children: "Noch nicht gelaufen."
	});
	return /* @__PURE__ */ jsxs("p", {
		className: job.lastOk ? "marginalia" : "text-sm",
		style: job.lastOk ? void 0 : { color: "var(--color-danger)" },
		children: [
			job.lastOk ? "Zuletzt" : "Fehlgeschlagen",
			" ",
			showTime(job.lastStarted),
			": ",
			job.lastMessage
		]
	});
}
/** Whether something keeps the backend going when nobody visits. */
function Heartbeat({ heartbeat, now }) {
	const extern = heartbeat.extern === null ? null : now - heartbeat.extern;
	if (extern !== null && extern < EXTERN_STALE) return /* @__PURE__ */ jsxs("p", {
		className: "marginalia",
		children: [
			"Der Taktgeber von außen läuft, zuletzt ",
			ago(extern),
			"."
		]
	});
	const request = heartbeat.request === null ? null : now - heartbeat.request;
	return /* @__PURE__ */ jsx("div", {
		className: "tds-alert tds-alert--info",
		children: /* @__PURE__ */ jsxs("div", {
			className: "tds-stack",
			children: [/* @__PURE__ */ jsxs("p", { children: [
				"Zurzeit arbeitet das Backend nur, wenn jemand eine Seite aufruft",
				request === null ? "" : ` (zuletzt ${ago(request)})`,
				". Bei wenig Besuch laufen Aufgaben dadurch verspätet."
			] }), /* @__PURE__ */ jsxs("p", { children: ["Für pünktliche Läufe richten Sie bei Ihrem Hoster eine geplante Aufgabe vom Typ „URL abrufen“ ein, die jede Minute diese Adresse aufruft: ", /* @__PURE__ */ jsx("code", {
				className: "break-all",
				children: TICK_URL
			})] })]
		})
	});
}
var KINDS = [
	["minutes", "Alle paar Minuten"],
	["hourly", "Jede volle Stunde"],
	["daily", "Täglich"],
	["weekly", "Wöchentlich"],
	["monthly", "Monatlich"],
	["once", "Einmalig"],
	["cron", "Eigener Cron-Ausdruck"]
];
function JobForm({ job, onClose, onSaved }) {
	const [title, setTitle] = useState(job?.title ?? "");
	const [url, setUrl] = useState(job?.url ?? "");
	const [form, setForm] = useState(() => job === null ? EMPTY_SCHEDULE : job.schedule === "" ? {
		...EMPTY_SCHEDULE,
		kind: "once",
		at: job.nextRun === null ? "" : toBerlinInput(job.nextRun)
	} : parseSchedule(job.schedule));
	const [error, setError] = useState(null);
	const [busy, setBusy] = useState(false);
	const own = job === null || job.custom;
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const save = async () => {
		const schedule = toCron(form);
		setBusy(true);
		const res = await send(job === null ? ENDPOINT : `${ENDPOINT}/${job.id}`, job === null ? "POST" : "PUT", {
			...own ? {
				title,
				url
			} : {},
			schedule: schedule === job?.defaultSchedule ? null : schedule,
			...form.kind === "once" ? { runAt: berlinSeconds(form.at) } : {},
			enabled: form.kind === "once" || (job?.enabled ?? true)
		});
		if (!res?.ok) {
			setError(await failure(res, "Nicht gespeichert"));
			setBusy(false);
			return;
		}
		toast.success("Zeitplan gespeichert.");
		await onSaved();
		onClose();
	};
	return /* @__PURE__ */ jsxs("form", {
		className: "tds-card tds-stack",
		"aria-label": job === null ? "Neuer Zeitplan" : `${job.title} bearbeiten`,
		onSubmit: (e) => {
			e.preventDefault();
			save();
		},
		children: [
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			own ? /* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm font-semibold",
						children: "Name"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						value: title,
						maxLength: 150,
						required: true,
						onChange: (e) => setTitle(e.target.value)
					})]
				}), /* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm font-semibold",
						children: "Adresse, die abgerufen wird"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "url",
						value: url,
						placeholder: "https://",
						required: true,
						onChange: (e) => setUrl(e.target.value)
					})]
				})]
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Wann"
						}), /* @__PURE__ */ jsx("select", {
							className: "field-boxed",
							value: form.kind,
							onChange: (e) => set({ kind: e.target.value }),
							children: KINDS.filter(([kind]) => own || kind !== "once").map(([kind, label]) => /* @__PURE__ */ jsx("option", {
								value: kind,
								children: label
							}, kind))
						})]
					}),
					form.kind === "minutes" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Abstand"
						}), /* @__PURE__ */ jsx("select", {
							className: "field-boxed",
							value: form.minutes,
							onChange: (e) => set({ minutes: Number(e.target.value) }),
							children: MINUTE_STEPS.map((m) => /* @__PURE__ */ jsxs("option", {
								value: m,
								children: [m, " Minuten"]
							}, m))
						})]
					}) : null,
					form.kind === "weekly" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Wochentag"
						}), /* @__PURE__ */ jsx("select", {
							className: "field-boxed",
							value: form.weekday,
							onChange: (e) => set({ weekday: Number(e.target.value) }),
							children: WEEKDAYS.map((name, i) => /* @__PURE__ */ jsx("option", {
								value: i + 1,
								children: name
							}, name))
						})]
					}) : null,
					form.kind === "monthly" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Tag im Monat"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "number",
							min: 1,
							max: 31,
							required: true,
							value: form.day,
							onChange: (e) => set({ day: Number(e.target.value) })
						})]
					}) : null,
					form.kind === "daily" || form.kind === "weekly" || form.kind === "monthly" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Uhrzeit (Berlin)"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "time",
							required: true,
							value: form.time,
							onChange: (e) => set({ time: e.target.value })
						})]
					}) : null,
					form.kind === "once" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Zeitpunkt (Berlin)"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "datetime-local",
							required: true,
							value: form.at,
							onChange: (e) => set({ at: e.target.value })
						})]
					}) : null,
					form.kind === "cron" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: "Minute, Stunde, Tag, Monat, Wochentag"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							required: true,
							value: form.cron,
							placeholder: "0 8 * * 1-5",
							spellCheck: false,
							onChange: (e) => set({ cron: e.target.value })
						})]
					}) : null
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar justify-end",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: onClose,
					children: "Abbrechen"
				}), /* @__PURE__ */ jsx("button", {
					type: "submit",
					className: "btn btn-primary",
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				})]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/zeitplaene.astro
var zeitplaene_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Zeitplaene,
	file: () => $$file,
	url: () => $$url
});
var $$Zeitplaene = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Zeitpläne" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><div><p class="tds-page__eyebrow">System</p><h1 class="tds-page__title">Zeitpläne</h1><p class="tds-page__lede">Was das Backend von selbst erledigt, wann es das tut und wie es lief.</p></div></div>${renderComponent($$result, "JobsAdmin", JobsAdmin, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/JobsAdmin.tsx",
		"client:component-export": "default"
	})}</section>` })}`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/zeitplaene.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/zeitplaene.astro";
var $$url = "/zeitplaene";
// \0virtual:astro:page:node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/zeitplaene@_@astro
var page = () => zeitplaene_exports;
export { page };
