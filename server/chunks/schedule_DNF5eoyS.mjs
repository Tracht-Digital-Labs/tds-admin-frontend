// node_modules/@tracht-digital-labs/tds-core-frontend/src/lib/schedule.ts
var EMPTY_SCHEDULE = {
	kind: "daily",
	minutes: 15,
	time: "06:00",
	weekday: 1,
	day: 1,
	at: "",
	cron: ""
};
var WEEKDAYS = [
	"Montag",
	"Dienstag",
	"Mittwoch",
	"Donnerstag",
	"Freitag",
	"Samstag",
	"Sonntag"
];
var MINUTE_STEPS = [
	5,
	10,
	15,
	30
];
var clock = (h, m) => `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
function parseSchedule(cron) {
	const form = {
		...EMPTY_SCHEDULE,
		cron
	};
	const step = /^\*\/(\d+) \* \* \* \*$/.exec(cron);
	if (step && MINUTE_STEPS.includes(Number(step[1]))) return {
		...form,
		kind: "minutes",
		minutes: Number(step[1])
	};
	if (cron === "0 * * * *") return {
		...form,
		kind: "hourly"
	};
	const at = /^(\d{1,2}) (\d{1,2}) (\*|\d{1,2}) \* (\*|[0-7])$/.exec(cron);
	if (!at) return {
		...form,
		kind: "cron"
	};
	const [, m = "", h = "", day = "", weekday = ""] = at;
	const time = clock(h, m);
	if (day === "*" && weekday === "*") return {
		...form,
		kind: "daily",
		time
	};
	if (day === "*") return {
		...form,
		kind: "weekly",
		time,
		weekday: Number(weekday) || 7
	};
	if (weekday === "*") return {
		...form,
		kind: "monthly",
		time,
		day: Number(day)
	};
	return {
		...form,
		kind: "cron"
	};
}
/** The cron expression, or "" for once (then `berlinSeconds(form.at)` says when). */
function toCron(form) {
	const [h = 0, m = 0] = form.time.split(":").map(Number);
	switch (form.kind) {
		case "minutes": return `*/${form.minutes} * * * *`;
		case "hourly": return "0 * * * *";
		case "daily": return `${m} ${h} * * *`;
		case "weekly": return `${m} ${h} * * ${form.weekday}`;
		case "monthly": return `${m} ${h} ${form.day} * *`;
		case "once": return "";
		case "cron": return form.cron.trim();
	}
}
function describeSchedule(cron) {
	if (cron === "") return "Einmalig";
	const f = parseSchedule(cron);
	switch (f.kind) {
		case "minutes": return `Alle ${f.minutes} Minuten`;
		case "hourly": return "Jede volle Stunde";
		case "daily": return `Täglich um ${f.time} Uhr`;
		case "weekly": return `Jeden ${WEEKDAYS[f.weekday - 1]} um ${f.time} Uhr`;
		case "monthly": return `Am ${f.day}. jedes Monats um ${f.time} Uhr`;
		default: return `Zeitplan ${cron}`;
	}
}
var parts = new Intl.DateTimeFormat("sv-SE", {
	timeZone: "Europe/Berlin",
	dateStyle: "short",
	timeStyle: "medium"
});
var wall = (ms) => Date.parse(`${parts.format(ms).replace(" ", "T")}Z`);
/** Unix seconds of a Berlin wall-clock time as `<input type="datetime-local">` gives it. */
function berlinSeconds(local) {
	const target = local.length < 16 ? NaN : Date.parse(`${local.slice(0, 16)}:00Z`);
	if (Number.isNaN(target)) return NaN;
	let ms = target - (wall(target) - target);
	ms = target - (wall(ms) - ms);
	return Math.round(ms / 1e3);
}
var toBerlinInput = (seconds) => parts.format(seconds * 1e3).replace(" ", "T").slice(0, 16);
var dateTime = new Intl.DateTimeFormat("de-DE", {
	timeZone: "Europe/Berlin",
	day: "2-digit",
	month: "2-digit",
	hour: "2-digit",
	minute: "2-digit"
});
var showTime = (seconds) => `${dateTime.format(seconds * 1e3)} Uhr`;
function ago(seconds) {
	if (seconds < 90) return "vor einer Minute";
	if (seconds < 5400) return `vor ${Math.round(seconds / 60)} Minuten`;
	if (seconds < 129600) return `vor ${Math.round(seconds / 3600)} Stunden`;
	return `vor ${Math.round(seconds / 86400)} Tagen`;
}
export { berlinSeconds as a, showTime as c, ago as i, toBerlinInput as l, MINUTE_STEPS as n, describeSchedule as o, WEEKDAYS as r, parseSchedule as s, EMPTY_SCHEDULE as t, toCron as u };
