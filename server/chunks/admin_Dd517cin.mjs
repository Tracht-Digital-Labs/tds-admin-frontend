import { i as useCachedJson, t as ApiError } from "./chunk-73NHKRAR_B7bMBOVz.mjs";
import { F as sendJson, N as describeFailure, X as toast, j as apiFetch } from "./Layout_BXCyjUSg.mjs";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-shared/dist/admin/index.js
var DAYS = 30;
var LIMIT = 1e3;
function hostOf(origin) {
	try {
		return origin ? new URL(origin).host || null : null;
	} catch {
		return null;
	}
}
function usePageStats(origin) {
	const host = hostOf(origin);
	const { data, error } = useCachedJson(host ? `/analytics/pages?host=${encodeURIComponent(host)}&limit=${LIMIT}` : null);
	return useMemo(() => {
		const pages = Array.isArray(data?.pages) && typeof data.total === "number" ? data.pages : null;
		const hidden = error instanceof ApiError && [
			401,
			403,
			404
		].includes(error.status);
		if (!host || hidden || !data && !error) return null;
		return {
			host,
			rows: pages && new Map(pages.map((p) => [p.path, p])),
			failed: pages === null,
			complete: pages !== null && (data?.total ?? 0) <= pages.length
		};
	}, [
		host,
		data,
		error
	]);
}
function time(ms) {
	const s = Math.round(ms / 1e3);
	return s < 60 ? `${s} s` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min`;
}
function summary(stats, path) {
	if (stats.failed) return "Zahlen nicht geladen";
	const row = stats.rows?.get(path);
	if (!row) return stats.complete ? `Keine Aufrufe in ${DAYS} Tagen` : "Zahlen in der Statistik";
	const views = `${row.pageviews.toLocaleString("de-DE")} ${row.pageviews === 1 ? "Aufruf" : "Aufrufe"} in ${DAYS} Tagen`;
	return row.avgTimeMs === null ? views : `${views} \xB7 \xD8 ${time(row.avgTimeMs)}`;
}
function PageStats({ stats, pages, name }) {
	if (!stats || pages.length === 0) return null;
	return /* @__PURE__ */ jsx("span", {
		className: "tds-stack tds-stack--tight",
		children: pages.map((page) => /* @__PURE__ */ jsxs("span", {
			className: "tds-row",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "marginalia",
				children: [page.label ? `${page.label}: ` : "", summary(stats, page.path)]
			}), /* @__PURE__ */ jsx("a", {
				className: "btn btn-ghost text-xs",
				href: `/statistik?${new URLSearchParams({
					host: stats.host,
					path: page.path
				})}`,
				"aria-label": `Statistik zu ${name}${page.label ? ` (${page.label})` : ""}`,
				children: "Statistik"
			})]
		}, page.path))
	});
}
function secretHint(setting) {
	return setting?.configured ? `konfiguriert (\u2026${setting.last4 ?? "????"})` : "nicht konfiguriert";
}
function useRuntimeSettings(namespace) {
	const path = `/admin/settings/${namespace}`;
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [settings, setSettings] = useState(/* @__PURE__ */ new Map());
	const [busy, setBusy] = useState(false);
	const alive = useRef(true);
	const reload = useCallback(async () => {
		const res = await apiFetch(path).catch(() => null);
		if (!alive.current) return;
		if (res === null || !res.ok) {
			setError(describeFailure(res, "Einstellungen konnten nicht geladen werden", { adminOnly: true }));
			setLoaded(true);
			return;
		}
		const body = await res.json().catch(() => ({}));
		if (!alive.current) return;
		setSettings(new Map((body.settings ?? []).map((s) => [s.key, s])));
		setError(null);
		setLoaded(true);
	}, [path]);
	useEffect(() => {
		alive.current = true;
		reload();
		return () => {
			alive.current = false;
		};
	}, [reload]);
	return {
		loaded,
		error,
		settings,
		get: (key) => settings.get(key),
		value: (key, fallback = "") => settings.get(key)?.value || fallback,
		busy,
		save: useCallback(async (inputs, successText = "Gespeichert.") => {
			setBusy(true);
			const res = await sendJson(path, "PUT", { settings: inputs.map((s) => ({
				key: s.key,
				secret: s.secret ?? false,
				value: s.value
			})) }).catch(() => null);
			if (alive.current) setBusy(false);
			if (res === null || !res.ok) {
				toast.danger(describeFailure(res, "Speichern fehlgeschlagen", { adminOnly: true }));
				return false;
			}
			if (successText !== null) toast.success(successText);
			await reload();
			return true;
		}, [path, reload]),
		reload
	};
}
function SecretField({ label, setting, value, onChange, placeholder = "Neuen Wert setzen (leer = behalten)", disabled }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "block",
		children: [/* @__PURE__ */ jsxs("span", {
			className: "text-sm",
			children: [
				label,
				" ",
				/* @__PURE__ */ jsxs("em", {
					className: "opacity-60",
					children: [
						"(",
						secretHint(setting),
						")"
					]
				})
			]
		}), /* @__PURE__ */ jsx("input", {
			className: "field-boxed",
			type: "password",
			value,
			onChange: (e) => onChange(e.target.value),
			placeholder,
			autoComplete: "off",
			disabled
		})]
	});
}
var reasonOf = (body) => typeof body.error === "string" && body.error.trim() !== "" ? body.error.trim() : null;
function usePairing({ base, profile, subject, rebuildBody = {}, rebuildSuccess = "Cache-Neubau wurde angefragt.", ambiguousHint = "Bitte eine reine HTTPS-Adresse und bei mehreren Websites den passenden Website-Schlüssel angeben." }) {
	const [connection, setConnection] = useState(null);
	const [loading, setLoading] = useState(true);
	const [connecting, setConnecting] = useState(false);
	const [status, setStatus] = useState(null);
	const [installUrl, setInstallUrl] = useState(null);
	const [candidates, setCandidates] = useState(null);
	const reload = useCallback(async () => {
		try {
			const res = await apiFetch(`${base}/connection`);
			if (res.status === 404) setConnection(null);
			else if (res.ok) {
				const body = await res.json();
				setConnection(body.connection ?? body);
			} else setStatus(`Verbindungsstatus konnte nicht geladen werden (HTTP ${res.status}).`);
		} catch {
			setStatus("Verbindungsstatus konnte nicht geladen werden (Netzwerkfehler).");
		} finally {
			setLoading(false);
		}
	}, [base]);
	useEffect(() => {
		reload();
	}, [reload]);
	return {
		connection,
		loading,
		connecting,
		status,
		installUrl,
		candidates,
		connect: useCallback(async (origin, bindings) => {
			setConnecting(true);
			setStatus(null);
			setInstallUrl(null);
			try {
				const res = await sendJson(`${base}/connection/pairing`, "POST", {
					origin: origin.trim(),
					profile,
					...bindings === void 0 ? {} : { bindings }
				});
				const body = await res.json().catch(() => ({}));
				if (!res.ok) {
					if (Array.isArray(body.candidates)) setCandidates(body.candidates.map(String));
					const reason2 = reasonOf(body);
					setStatus(res.status === 422 ? reason2 ?? ambiguousHint : `Verbinden fehlgeschlagen (HTTP ${res.status})${reason2 ? `: ${reason2}` : "."}`);
					return false;
				}
				const link = body.fallback_url ?? body.install_url ?? null;
				setInstallUrl(link);
				if (body.delivered === true || body.connected === true) {
					toast.success(`${subject} ist mit der API verbunden.`);
					await reload();
					return true;
				}
				const reason = reasonOf(body);
				setStatus(`${subject} hat die Verbindung nicht direkt angenommen${reason ? ` (${reason})` : ""}. \xD6ffnen Sie den Einrichtungslink auf dem Server.`);
				return false;
			} catch {
				setStatus("Verbinden fehlgeschlagen (Netzwerkfehler).");
				return false;
			} finally {
				setConnecting(false);
			}
		}, [
			base,
			profile,
			subject,
			ambiguousHint,
			reload
		]),
		disconnect: useCallback(async () => {
			const res = await apiFetch(`${base}/connection`, { method: "DELETE" }).catch(() => null);
			if (res === null || !res.ok) {
				toast.danger(describeFailure(res, "Trennen fehlgeschlagen"));
				return false;
			}
			setConnection(null);
			setInstallUrl(null);
			toast.success("Verbindung getrennt.");
			return true;
		}, [base]),
		rebuildCache: useCallback(async () => {
			setStatus(null);
			const res = await sendJson(`${base}/cache/rebuild`, "POST", rebuildBody).catch(() => null);
			if (res !== null && res.ok) {
				toast.success(rebuildSuccess);
				return true;
			}
			if (res?.status === 422) setStatus("Die gespeicherte Website-Adresse ist ungültig.");
			else if (res?.status === 503) setStatus(`${subject} ist noch nicht vollst\xE4ndig mit der API verbunden.`);
			else if (res?.status === 502) setStatus(`${subject} ist erreichbar, aber der Cache-Neubau ist fehlgeschlagen. Bitte erneut versuchen.`);
			else toast.danger(describeFailure(res, "Cache-Neubau fehlgeschlagen"));
			return false;
		}, [
			base,
			subject,
			rebuildSuccess
		]),
		reload
	};
}
export { usePairing as a, usePageStats as i, SecretField as n, useRuntimeSettings as o, secretHint as r, PageStats as t };
