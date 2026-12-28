import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { $ as createComponent, F as sendJson, M as apiUrl, N as describeFailure, O as TabPanel, P as describeFailureFrom, T as Spinner, X as toast, j as apiFetch, k as Tabs, t as $$Layout, y as ConfirmDialog } from "./Layout_BXCyjUSg.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useEffect, useMemo, useRef, useState } from "react";
import { a as Presence, n as AnimatedList, o as TabIndicator, r as Collapse, t as AnimatedItem } from "./chunk-VY4YAQC3_19ijIUA_.mjs";
import { i as useCachedJson, n as invalidate, r as staleClass } from "./chunk-73NHKRAR_B7bMBOVz.mjs";
import { i as usePageStats, t as PageStats } from "./admin_Dd517cin.mjs";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as FileDropZone } from "./dropzone_D7-3NXRQ.mjs";
import { t as renderMarkdown } from "./markdown_MkA0ehbw.mjs";
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/AuthorManager.tsx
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
					}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("span", {
						className: "tds-row",
						children: [/* @__PURE__ */ jsx("strong", { children: a.name }), a.user_id ? /* @__PURE__ */ jsx("span", {
							className: "chip chip--cat-violet",
							children: "Panel-Nutzer"
						}) : null]
					}), a.bio ? /* @__PURE__ */ jsx("span", {
						className: "marginalia",
						children: a.bio
					}) : null] }), /* @__PURE__ */ jsxs("div", {
						className: "tds-toolbar",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							className: "btn btn-ghost",
							onClick: () => setEditingId(a.id),
							children: "Bearbeiten"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "btn btn-danger",
							onClick: () => setPendingDelete(a),
							children: "Entfernen"
						})]
					})] })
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
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/blogMedia.ts
var IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";
/** Wider than any column of the blog on a high-resolution screen. */
var MAX_EDGE = 1920;
/**
* The image's public address. Absolute, because an article is read on other
* hosts than the API. The size travels along so a page can reserve the space
* before the image arrives.
*/
var imageUrl = (image) => apiUrl(`/content/blog-media/${image.key}?size=${image.width}x${image.height}`);
/** The library key inside an image's public address. */
var imageKey = (url) => /\/content\/blog-media\/([a-f0-9]{24})/.exec(url)?.[1] ?? null;
var imageMarkdown = (image) => `![${image.alt}](${imageUrl(image)})`;
/** Put a block on lines of its own at the cursor; returns the text and the cursor behind it. */
function insertBlock(text, block, at) {
	const before = text.slice(0, at).replace(/\n*$/, "");
	const after = text.slice(at).replace(/^\n*/, "");
	const head = before === "" ? block : `${before}\n\n${block}`;
	return {
		text: `${head}\n\n${after}`,
		cursor: head.length + 2
	};
}
/** The size that fits the longest edge into the limit; never larger than the original. */
function fitSize(width, height, max = MAX_EDGE) {
	const scale = Math.min(1, max / Math.max(width, height));
	return {
		width: Math.max(1, Math.round(width * scale)),
		height: Math.max(1, Math.round(height * scale))
	};
}
/**
* Scale a photo down and re-encode it as WebP before the upload. That also
* drops its metadata, which for a phone photo includes where it was taken.
* Rejects when the browser cannot read the file as an image.
*/
async function shrinkImage(file) {
	const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
	const { width, height } = fitSize(bitmap.width, bitmap.height);
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	const encode = (type) => new Promise((resolve) => canvas.toBlob(resolve, type, .85));
	let blob = await encode("image/webp");
	if (blob !== null && blob.type !== "image/webp" && file.type !== "image/png") blob = await encode("image/jpeg");
	if (blob === null) throw new Error("encode failed");
	const extension = {
		"image/webp": "webp",
		"image/jpeg": "jpg"
	}[blob.type] ?? "png";
	return new File([blob], `${file.name.replace(/\.[^.]*$/, "")}.${extension}`, { type: blob.type });
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/MediaLibrary.tsx
var mediaPath = (blogKey) => `/blogs/${blogKey}/media`;
/** The images of a blog: upload, describe, delete, and with `pick` choose one for the article. */
function MediaLibrary({ blogKey, pick, upload: uploads = true }) {
	const path = mediaPath(blogKey);
	const query = useCachedJson(path);
	const images = query.data?.media ?? [];
	const [uploading, setUploading] = useState(0);
	const [problems, setProblems] = useState([]);
	const [removing, setRemoving] = useState(null);
	const [busy, setBusy] = useState(false);
	const upload = async (files) => {
		setProblems([]);
		setUploading(files.length);
		let done = 0;
		for (const file of files) {
			const { problem } = await uploadImage(blogKey, file);
			if (problem === void 0) done += 1;
			else setProblems((all) => [...all, problem]);
			setUploading((left) => left - 1);
		}
		if (done > 0) toast.success(done === 1 ? "Bild hochgeladen." : `${done} Bilder hochgeladen.`);
	};
	const remove = async () => {
		if (!removing) return;
		setBusy(true);
		const res = await apiFetch(`${path}/${removing.key}`, { method: "DELETE" }).catch(() => null);
		setBusy(false);
		setRemoving(null);
		if (!res?.ok) {
			toast.danger(await describeFailureFrom(res, "Löschen fehlgeschlagen"));
			return;
		}
		toast.success("Bild gelöscht.");
		invalidate(path);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			uploads ? /* @__PURE__ */ jsx(FileDropZone, {
				label: "Bilder auswählen",
				hint: "oder hierher ziehen · JPEG, PNG oder WebP",
				activeLabel: "Loslassen zum Hochladen",
				accept: IMAGE_ACCEPT,
				multiple: true,
				disabled: uploading > 0,
				onFiles: (files) => void upload(files),
				children: uploading > 0 ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : null
			}) : null,
			problems.map((problem) => /* @__PURE__ */ jsx(Alert, { children: problem }, problem)),
			query.error ? /* @__PURE__ */ jsxs(Alert, { children: [
				"Bilder konnten nicht geladen werden (",
				query.error.message,
				")."
			] }) : null,
			query.loading ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : null,
			!query.loading && !query.error && images.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Noch keine Bilder."
			}) : null,
			images.length > 0 ? /* @__PURE__ */ jsx("ul", {
				className: "tds-list",
				children: images.map((image) => /* @__PURE__ */ jsx(ImageRow, {
					blogKey,
					image,
					pick,
					onRemove: () => setRemoving(image)
				}, image.key))
			}) : null,
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: removing !== null,
				title: `Bild „${removing?.filename ?? ""}“ löschen?`,
				message: "Das lässt sich nicht rückgängig machen.",
				busy,
				onConfirm: () => void remove(),
				onCancel: () => setRemoving(null)
			})
		]
	});
}
/** Upload one image; returns it, or what went wrong. */
async function uploadImage(blogKey, file) {
	const path = mediaPath(blogKey);
	const form = new FormData();
	try {
		form.append("file", await shrinkImage(file));
	} catch {
		return { problem: `${file.name}: Die Datei lässt sich nicht als Bild lesen.` };
	}
	const res = await apiFetch(path, {
		method: "POST",
		body: form
	}).catch(() => null);
	if (!res?.ok) return { problem: `${file.name}: ${await describeFailureFrom(res, "Hochladen fehlgeschlagen")}` };
	const { media } = await res.json();
	invalidate(path);
	return { image: media };
}
/**
* The mark "made with AI". It belongs to the image, so every article that shows
* it gets the label; their cached pages are rebuilt.
*/
function AiMark({ blogKey, image }) {
	const [busy, setBusy] = useState(false);
	const save = async (aiGenerated) => {
		setBusy(true);
		const res = await sendJson(`${mediaPath(blogKey)}/${image.key}`, "PUT", { aiGenerated }).catch(() => null);
		setBusy(false);
		if (!res?.ok) {
			toast.danger(describeFailure(res, "KI-Markierung nicht gespeichert"));
			return;
		}
		toast.success(aiGenerated ? "Als KI-Bild markiert." : "KI-Markierung entfernt.");
		invalidate(mediaPath(blogKey));
		for (const slug of image.usedIn) await sendJson(`/blogs/${blogKey}/cache/rebuild`, "POST", { slug }).catch(() => null);
	};
	return /* @__PURE__ */ jsxs("label", {
		className: "tds-row",
		children: [/* @__PURE__ */ jsx("input", {
			type: "checkbox",
			"aria-label": `${image.filename}: KI-Bild`,
			checked: image.aiGenerated,
			disabled: busy,
			onChange: (e) => void save(e.target.checked)
		}), /* @__PURE__ */ jsx("span", { children: "KI-Bild (wird im Blog auf dem Bild gekennzeichnet)" })]
	});
}
function ImageRow({ blogKey, image, pick, onRemove }) {
	const path = mediaPath(blogKey);
	const [alt, setAlt] = useState(image.alt);
	const described = alt.trim() !== "";
	const saveAlt = async () => {
		if (alt.trim() === image.alt) return;
		const res = await sendJson(`${path}/${image.key}`, "PUT", { alt: alt.trim() }).catch(() => null);
		if (!res?.ok) {
			toast.danger(describeFailure(res, "Bildbeschreibung nicht gespeichert"));
			return;
		}
		toast.success("Bildbeschreibung gespeichert.");
		invalidate(path);
	};
	return /* @__PURE__ */ jsxs("li", {
		className: "tds-list__row",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-start gap-3",
			children: [/* @__PURE__ */ jsx("img", {
				src: imageUrl(image),
				alt: "",
				width: 96,
				height: 72,
				loading: "lazy",
				className: "w-24 h-18 object-cover"
			}), /* @__PURE__ */ jsxs("div", {
				className: "tds-stack tds-stack--tight grow",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: [/* @__PURE__ */ jsx("span", { children: "Bildbeschreibung" }), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: alt,
							maxLength: 300,
							placeholder: "Was ist zu sehen?",
							onChange: (e) => setAlt(e.target.value),
							onBlur: () => void saveAlt()
						})]
					}),
					/* @__PURE__ */ jsx(AiMark, {
						blogKey,
						image
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "marginalia break-all",
						children: [
							image.filename,
							" · ",
							image.width,
							" × ",
							image.height,
							" ·",
							" ",
							image.usedIn.length > 0 ? `verwendet in ${image.usedIn.join(", ")}` : "nicht verwendet"
						]
					}),
					pick?.needsAlt && !described ? /* @__PURE__ */ jsx("span", {
						className: "marginalia",
						children: "Zum Einfügen zuerst beschreiben, was zu sehen ist."
					}) : null
				]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "tds-toolbar",
			children: pick ? /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-primary",
				"aria-label": `${image.filename}: ${pick.label}`,
				disabled: pick.needsAlt && !described,
				onClick: () => pick.onPick({
					...image,
					alt: alt.trim()
				}),
				children: pick.label
			}) : /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-ghost",
				"aria-label": `${image.filename} löschen`,
				disabled: image.usedIn.length > 0,
				title: image.usedIn.length > 0 ? "Wird in einem Beitrag verwendet" : void 0,
				onClick: onRemove,
				children: "Löschen"
			})
		})]
	});
}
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
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/post.ts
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
var LANGS = ["de", "en"];
var isImageUrl = (value) => /^https?:\/\//.test(value ?? "");
/** Group the language versions of each article; German leads. The API's order is kept. */
function groupArticles(posts) {
	const bySlug = /* @__PURE__ */ new Map();
	for (const post of posts) bySlug.set(post.slug, [...bySlug.get(post.slug) ?? [], post]);
	return [...bySlug].map(([slug, found]) => {
		const versions = found.sort((a, b) => a.lang.localeCompare(b.lang));
		const lead = versions[0];
		return {
			slug,
			title: lead.title,
			category: lead.category ?? "",
			cover: versions.map((v) => v.cover_hint).find(isImageUrl) ?? null,
			author: lead.author_name ?? null,
			versions
		};
	});
}
var NO_FILTER = {
	query: "",
	status: "all",
	category: ""
};
var statusOf = (post) => isScheduled(post) ? "scheduled" : post.draft ? "draft" : "published";
/** The articles that match every part of the filter; one matching language version is enough. */
function filterArticles(articles, { query, status, category }) {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	return articles.filter((article) => {
		if (category !== "" && !article.versions.some((v) => v.category === category)) return false;
		if (status === "untranslated" && article.versions.length > 1) return false;
		if (status !== "all" && status !== "untranslated" && !article.versions.some((v) => statusOf(v) === status)) return false;
		const text = [
			article.slug,
			article.author,
			...article.versions.map((v) => v.title)
		].join(" ").toLowerCase();
		return words.every((word) => text.includes(word));
	});
}
/** A slug from a title: umlauts spelled out, at most 64 characters, cut between words. */
function slugFromTitle(title) {
	const spelled = title.toLowerCase().replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue").replaceAll("ß", "ss").normalize("NFD").replace(/[^a-z0-9\s-]/g, "").replace(/[\s-]+/g, "-").replace(/^-|-$/g, "");
	if (spelled.length <= 64) return spelled;
	const cut = spelled.slice(0, 65);
	return cut.slice(0, cut.lastIndexOf("-") > 0 ? cut.lastIndexOf("-") : 64);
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
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/ShortLinkPicker.tsx
/**
* Insert one of the shop's short links into the text. They live in the shop
* extension; without it, or without the right to read it, there is nothing to
* offer and nothing is shown.
*/
function ShortLinkPicker({ onPick }) {
	const links = (useCachedJson("/shop/links").data?.links ?? []).filter((link) => link.active);
	const [slug, setSlug] = useState("");
	if (links.length === 0) return null;
	const insert = () => {
		const link = links.find((l) => l.slug === slug);
		if (!link) return;
		onPick(`[${link.label}](${link.url})`);
		setSlug("");
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("select", {
		className: "field-boxed",
		"aria-label": "Affiliate-Link wählen",
		value: slug,
		onChange: (e) => setSlug(e.target.value),
		children: [/* @__PURE__ */ jsx("option", {
			value: "",
			children: "Affiliate-Link wählen"
		}), links.map((link) => /* @__PURE__ */ jsx("option", {
			value: link.slug,
			children: link.label
		}, link.slug))]
	}), /* @__PURE__ */ jsx("button", {
		type: "button",
		className: "btn btn-ghost",
		disabled: slug === "",
		onClick: insert,
		children: "Link einfügen"
	})] });
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/PostEditor.tsx
var EDITOR_TABS = [
	["text", "Text"],
	["cover", "Titelbild und Angaben"],
	["search", "Suche und Antworten"]
];
/** One language version of an article. */
function PostEditor({ blogKey, post, isExisting, authors, cacheConfigured, onDone, onCancel }) {
	const [form, setForm] = useState(post);
	const [status, setStatus] = useState(null);
	const [busy, setBusy] = useState(false);
	const [preview, setPreview] = useState(false);
	const [tab, setTab] = useState("text");
	const [picking, setPicking] = useState(false);
	/** Until the slug is typed by hand it follows the title. */
	const [slugTouched, setSlugTouched] = useState(isExisting || post.slug !== "");
	const bodyRef = useRef(null);
	const [confirmDelete, setConfirmDelete] = useState(false);
	const set = (field, value) => setForm((f) => ({
		...f,
		[field]: value
	}));
	const setTitle = (title) => setForm((f) => ({
		...f,
		title,
		slug: slugTouched ? f.slug : slugFromTitle(title)
	}));
	/** Put a block or a link into the text where the cursor last stood. */
	const insert = (markdown, asBlock) => {
		const at = bodyRef.current?.selectionStart ?? form.body.length;
		const next = asBlock ? insertBlock(form.body, markdown, at) : {
			text: form.body.slice(0, at) + markdown + form.body.slice(at),
			cursor: at + markdown.length
		};
		set("body", next.text);
		requestAnimationFrame(() => {
			bodyRef.current?.focus();
			bodyRef.current?.setSelectionRange(next.cursor, next.cursor);
		});
	};
	const save = async () => {
		if (!/^[a-z0-9-]{2,64}$/.test(form.slug)) {
			setStatus("Slug muss kebab-case sein (a-z, 0-9, -).");
			setTab("text");
			return;
		}
		if (form.title.trim() === "" || form.body.trim() === "") {
			setStatus("Titel und Inhalt sind erforderlich.");
			setTab("text");
			return;
		}
		const answerIssue = answerProblem(form);
		if (answerIssue !== null) {
			setStatus(answerIssue);
			setTab("search");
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
		className: "blog-editor tds-stack",
		children: [
			/* @__PURE__ */ jsx("button", {
				className: "btn btn-ghost",
				type: "button",
				onClick: onCancel,
				children: "← Beiträge"
			}),
			/* @__PURE__ */ jsx("h2", { children: isExisting ? "Beitrag bearbeiten" : "Neuer Beitrag" }),
			/* @__PURE__ */ jsx(Tabs, {
				tabs: EDITOR_TABS,
				value: tab,
				onChange: setTab,
				label: "Bereiche des Beitrags",
				idPrefix: "post-editor"
			}),
			/* @__PURE__ */ jsxs(TabPanel, {
				idPrefix: "post-editor",
				id: "text",
				active: tab === "text",
				className: "tds-stack",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: ["Titel", /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							value: form.title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "Titel des Beitrags"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ jsxs("label", {
								className: "tds-field-row",
								children: ["Slug", /* @__PURE__ */ jsx("input", {
									className: "field-boxed",
									value: form.slug,
									onChange: (e) => {
										setSlugTouched(true);
										set("slug", e.target.value);
									},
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
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "tds-field-row",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "tds-row tds-row--between",
								children: [/* @__PURE__ */ jsx("span", { children: "Inhalt (Markdown)" }), /* @__PURE__ */ jsxs("div", {
									className: "tds-toolbar",
									children: [preview ? null : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(ShortLinkPicker, { onPick: (markdown) => insert(markdown, false) }), /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "btn btn-ghost",
										"aria-expanded": picking,
										onClick: () => setPicking((v) => !v),
										children: "Bild einfügen"
									})] }), /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "btn btn-ghost",
										onClick: () => setPreview((v) => !v),
										children: preview ? "Bearbeiten" : "Vorschau"
									})]
								})]
							}),
							/* @__PURE__ */ jsx(Collapse, {
								open: picking && !preview,
								children: /* @__PURE__ */ jsx(MediaLibrary, {
									blogKey,
									pick: {
										label: "Einfügen",
										needsAlt: true,
										onPick: (image) => {
											insert(imageMarkdown(image), true);
											setPicking(false);
										}
									}
								})
							}),
							preview ? /* @__PURE__ */ jsx("div", {
								className: "blog-editor__preview prose",
								dangerouslySetInnerHTML: { __html: renderMarkdown(form.body) }
							}) : /* @__PURE__ */ jsx("textarea", {
								ref: bodyRef,
								className: "field-boxed",
								"aria-label": "Inhalt (Markdown)",
								value: form.body,
								onChange: (e) => set("body", e.target.value),
								rows: 18,
								spellCheck: false,
								placeholder: "# Überschrift\n\nText in Markdown …"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsxs(TabPanel, {
				idPrefix: "post-editor",
				id: "cover",
				active: tab === "cover",
				className: "tds-stack",
				children: [
					/* @__PURE__ */ jsx(CoverField, {
						blogKey,
						value: form.cover_hint,
						open: tab === "cover",
						onChange: (value) => set("cover_hint", value)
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
					})
				]
			}),
			/* @__PURE__ */ jsxs(TabPanel, {
				idPrefix: "post-editor",
				id: "search",
				active: tab === "search",
				className: "tds-stack",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: ["Meta-Description (SEO)", /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						value: form.meta_description,
						onChange: (e) => set("meta_description", e.target.value),
						maxLength: 300,
						placeholder: "Suchmaschinen-Beschreibung (≤160 Zeichen ideal)"
					})]
				}), /* @__PURE__ */ jsx(PostAnswerFields, {
					value: {
						short_answer: form.short_answer,
						related_product: form.related_product,
						faq: form.faq
					},
					onChange: (a) => setForm((f) => ({
						...f,
						...a
					}))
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
/** How the blog crops the cover (Article.astro and listing.css in tds-blog-frontend). */
var COVER_CROPS = [["Im Artikel", "aspect-[3/2]"], ["In der Übersicht", "aspect-video"]];
/** The article's cover: a preview as the blog crops it, a drop zone, and the library to reuse an image. */
function CoverField({ blogKey, value, open, onChange }) {
	const [choosing, setChoosing] = useState(false);
	const [uploading, setUploading] = useState(false);
	const [problem, setProblem] = useState(null);
	const chosen = isImageUrl(value);
	const key = chosen ? imageKey(value) : null;
	const image = useCachedJson(open && key ? `/blogs/${blogKey}/media` : null).data?.media.find((m) => m.key === key);
	const choose = (image) => {
		onChange(imageUrl(image));
		setChoosing(false);
		setProblem(null);
	};
	const upload = async (file) => {
		setProblem(null);
		setUploading(true);
		const result = await uploadImage(blogKey, file);
		setUploading(false);
		if (result.image) choose(result.image);
		else setProblem(result.problem);
	};
	return /* @__PURE__ */ jsxs("section", {
		className: "tds-stack tds-stack--tight",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "tds-row tds-row--between",
				children: [/* @__PURE__ */ jsx("h3", { children: "Titelbild" }), /* @__PURE__ */ jsxs("div", {
					className: "tds-toolbar",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost",
						"aria-expanded": choosing,
						onClick: () => setChoosing((v) => !v),
						children: "Aus vorhandenen wählen"
					}), value !== "" ? /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost",
						onClick: () => onChange(""),
						children: "Titelbild entfernen"
					}) : null]
				})]
			}),
			chosen ? /* @__PURE__ */ jsx("div", {
				className: "grid gap-4 sm:grid-cols-2 max-w-3xl",
				children: COVER_CROPS.map(([where, crop]) => /* @__PURE__ */ jsxs("figure", {
					className: "tds-stack tds-stack--tight",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "relative block",
						children: [/* @__PURE__ */ jsx("img", {
							src: value,
							alt: `Titelbild-Vorschau: ${where}`,
							className: `w-full object-cover ${crop}`
						}), image?.aiGenerated ? /* @__PURE__ */ jsx("span", {
							className: "absolute right-2 bottom-2 px-2 rounded bg-black/65 text-white text-xs",
							children: "KI-Bild"
						}) : null]
					}), /* @__PURE__ */ jsx("figcaption", {
						className: "marginalia",
						children: where
					})]
				}, where))
			}) : null,
			image ? /* @__PURE__ */ jsx(AiMark, {
				blogKey,
				image
			}) : null,
			value !== "" && !chosen ? /* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: ["Hinterlegter Bild-Hinweis: ", value]
			}) : null,
			value === "" ? /* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Ohne eigenes Titelbild gestaltet der Blog eines aus dem Titel."
			}) : null,
			/* @__PURE__ */ jsx(FileDropZone, {
				label: chosen ? "Titelbild ersetzen" : "Titelbild auswählen",
				hint: "oder hierher ziehen · JPEG, PNG oder WebP",
				activeLabel: "Loslassen, um es als Titelbild zu verwenden",
				accept: IMAGE_ACCEPT,
				disabled: uploading,
				onFiles: ([file]) => {
					if (file) upload(file);
				},
				children: uploading ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : null
			}),
			problem ? /* @__PURE__ */ jsx(Alert, { children: problem }) : null,
			/* @__PURE__ */ jsx(Collapse, {
				open: open && choosing,
				children: /* @__PURE__ */ jsx(MediaLibrary, {
					blogKey,
					upload: false,
					pick: {
						label: "Als Titelbild",
						onPick: choose
					}
				})
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/islands/BlogsList.tsx
/**
* Blog-CMS — the CONTENT screen: pick a blog, pick an article, edit it.
*
* ### What is deliberately NOT here any more
*
* Adding and connecting a blog moved to **Einstellungen → Blog**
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
					children: "Einstellungen → Blog"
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
var BLOG_TABS = [
	["posts", "Beiträge"],
	["images", "Bilder"],
	["authors", "Autoren"],
	["translation", "Übersetzung"]
];
/** One blog's articles, images and authors, plus the editor for the chosen article. */
function BlogPosts({ blog }) {
	const postsQuery = useCachedJson(`/blogs/${blog.blog_key}/posts`);
	const authorsQuery = useCachedJson("/blog/authors");
	const authors = useMemo(() => authorsQuery.data?.authors ?? [], [authorsQuery.data]);
	const [tab, setTab] = useState("posts");
	const [filter, setFilter] = useState(NO_FILTER);
	const articles = useMemo(() => groupArticles(postsQuery.data?.posts ?? []), [postsQuery.data]);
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
		} else if (res.status === 503) setBackfillStatus("Automatische Übersetzung ist nicht konfiguriert (Einstellungen → Blog).");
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
		} else if (res.status === 422) setCacheStatus("Für diesen Blog ist keine Adresse hinterlegt (Einstellungen → Blog).");
		else if (res.status === 503) setCacheStatus("Der Seiten-Cache ist nicht vollständig konfiguriert (Token unter Einstellungen → Blog prüfen).");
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
	const newPost = (preset = {}) => {
		setIsExisting(false);
		setEditing({
			...EMPTY_POST,
			...preset
		});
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
					className: "btn btn-primary",
					type: "button",
					onClick: () => newPost(),
					children: "Neuer Beitrag"
				})]
			}),
			/* @__PURE__ */ jsx(Tabs, {
				tabs: BLOG_TABS,
				value: tab,
				onChange: setTab,
				label: "Bereiche des Blogs",
				idPrefix: "blog"
			}),
			/* @__PURE__ */ jsxs(TabPanel, {
				idPrefix: "blog",
				id: "posts",
				active: tab === "posts",
				className: "tds-stack",
				children: [
					postsQuery.error ? /* @__PURE__ */ jsx(Alert, { children: articles.length === 0 ? `Beiträge konnten nicht geladen werden (${postsQuery.error.message}).` : `Die Beiträge konnten nicht aktualisiert werden (${postsQuery.error.message}). Die angezeigten Daten können veraltet sein.` }) : null,
					/* @__PURE__ */ jsx(Collapse, {
						open: Boolean(cacheStatus),
						children: /* @__PURE__ */ jsx(Alert, {
							tone: "neutral",
							children: cacheStatus
						})
					}),
					postsQuery.loading ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : /* @__PURE__ */ jsx(ArticleList, {
						articles,
						origin: blog.cache_url,
						stale: postsQuery.stale,
						filter,
						onFilter: setFilter,
						onOpen: (post) => void openPost(post),
						onTranslate: (article, lang) => newPost({
							slug: article.slug,
							lang,
							category: article.category || "allgemein"
						}),
						onRebuild: (slug) => void rebuildArticle(slug)
					})
				]
			}),
			/* @__PURE__ */ jsx(TabPanel, {
				idPrefix: "blog",
				id: "images",
				active: tab === "images",
				unmount: true,
				children: /* @__PURE__ */ jsx(MediaLibrary, { blogKey: blog.blog_key })
			}),
			/* @__PURE__ */ jsx(TabPanel, {
				idPrefix: "blog",
				id: "authors",
				active: tab === "authors",
				unmount: true,
				children: /* @__PURE__ */ jsx(AuthorManager, {
					authors,
					loading: authorsQuery.loading,
					stale: authorsQuery.stale,
					error: authorsQuery.error,
					onChange: () => invalidate("/blog/authors")
				})
			}),
			/* @__PURE__ */ jsxs(TabPanel, {
				idPrefix: "blog",
				id: "translation",
				active: tab === "translation",
				className: "tds-stack",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "marginalia",
						children: "Beim Speichern eines veröffentlichten Beitrags wird die Gegensprache per DeepL erzeugt (Schlüssel unter Einstellungen → Blog). Vorhandene Beiträge lassen sich hier nachziehen."
					}),
					/* @__PURE__ */ jsx(Collapse, {
						open: Boolean(backfillStatus),
						children: /* @__PURE__ */ jsx(Alert, {
							tone: "neutral",
							children: backfillStatus
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "tds-toolbar",
						children: /* @__PURE__ */ jsx("button", {
							className: "btn btn-primary",
							type: "button",
							onClick: backfill,
							children: "Übersetzungen nachziehen"
						})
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
var STATUS_FILTERS = [
	["all", "Alle"],
	["published", "Veröffentlicht"],
	["scheduled", "Geplant"],
	["draft", "Entwurf"],
	["untranslated", "Nur in einer Sprache"]
];
/** The articles, one row each: what it is on the left, what can be done on the right. */
function ArticleList({ articles, origin, stale, filter, onFilter, onOpen, onTranslate, onRebuild }) {
	const stats = usePageStats(origin);
	if (articles.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "tds-empty",
		children: "Noch keine Beiträge."
	});
	const categories = [...new Set(articles.flatMap((a) => a.versions.map((v) => v.category ?? "")))].filter(Boolean).sort();
	const shown = filterArticles(articles, filter);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
			children: [
				/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: [/* @__PURE__ */ jsx("span", { children: "Suche" }), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "search",
						value: filter.query,
						placeholder: "Titel, Slug oder Autor",
						onChange: (e) => onFilter({
							...filter,
							query: e.target.value
						})
					})]
				}),
				/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: [/* @__PURE__ */ jsx("span", { children: "Status" }), /* @__PURE__ */ jsx("select", {
						className: "field-boxed",
						value: filter.status,
						onChange: (e) => onFilter({
							...filter,
							status: e.target.value
						}),
						children: STATUS_FILTERS.map(([id, label]) => /* @__PURE__ */ jsx("option", {
							value: id,
							children: label
						}, id))
					})]
				}),
				/* @__PURE__ */ jsxs("label", {
					className: "tds-field-row",
					children: [/* @__PURE__ */ jsx("span", { children: "Kategorie" }), /* @__PURE__ */ jsxs("select", {
						className: "field-boxed",
						value: filter.category,
						onChange: (e) => onFilter({
							...filter,
							category: e.target.value
						}),
						children: [/* @__PURE__ */ jsx("option", {
							value: "",
							children: "Alle"
						}), categories.map((category) => /* @__PURE__ */ jsx("option", {
							value: category,
							children: category
						}, category))]
					})]
				})
			]
		}),
		/* @__PURE__ */ jsx("p", {
			className: "marginalia",
			"aria-live": "polite",
			children: shown.length === articles.length ? `${articles.length} Beiträge` : `${shown.length} von ${articles.length} Beiträgen`
		}),
		shown.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "tds-empty",
			children: "Kein Beitrag passt zu dieser Auswahl."
		}) : /* @__PURE__ */ jsx(AnimatedList, {
			className: staleClass(stale, "tds-list"),
			"aria-busy": stale,
			children: shown.map((article) => /* @__PURE__ */ jsxs(AnimatedItem, {
				className: "tds-list__row",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-3",
					children: [article.cover ? /* @__PURE__ */ jsx("img", {
						src: article.cover,
						alt: "",
						width: 64,
						height: 48,
						loading: "lazy",
						className: "w-16 h-12 object-cover"
					}) : null, /* @__PURE__ */ jsxs("div", {
						className: "tds-stack tds-stack--tight min-w-0",
						children: [
							/* @__PURE__ */ jsx("strong", { children: article.title }),
							/* @__PURE__ */ jsx("span", {
								className: "marginalia break-all",
								children: [
									article.slug,
									article.category,
									article.author
								].filter(Boolean).join(" · ")
							}),
							/* @__PURE__ */ jsx("span", {
								className: "tds-row",
								children: article.versions.map((version) => /* @__PURE__ */ jsx(VersionStatus, { version }, version.lang))
							}),
							/* @__PURE__ */ jsx(PageStats, {
								stats,
								pages: publicPages(article),
								name: article.title
							})
						]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "tds-toolbar",
					children: [LANGS.map((lang) => {
						const version = article.versions.find((v) => v.lang === lang);
						return version ? /* @__PURE__ */ jsxs("button", {
							className: "btn btn-ghost",
							type: "button",
							"aria-label": `${version.title} bearbeiten (${lang})`,
							onClick: () => onOpen(version),
							children: [lang.toUpperCase(), " bearbeiten"]
						}, lang) : /* @__PURE__ */ jsxs("button", {
							className: "btn btn-ghost",
							type: "button",
							"aria-label": `${lang.toUpperCase()}-Fassung von ${article.slug} anlegen`,
							onClick: () => onTranslate(article, lang),
							children: [lang.toUpperCase(), " anlegen"]
						}, lang);
					}), article.versions.some((v) => !v.draft) ? /* @__PURE__ */ jsx("button", {
						className: "btn btn-ghost",
						type: "button",
						title: "Nur die Seiten dieses Beitrags neu rendern",
						onClick: () => onRebuild(article.slug),
						children: "Cache neu bauen"
					}) : null]
				})]
			}, article.slug))
		})
	] });
}
/** The published language versions; a draft and a scheduled article have no page yet. */
function publicPages(article) {
	return article.versions.filter((v) => !v.draft && !isScheduled(v)).map((v) => ({
		path: `${v.lang === "en" ? "/en" : ""}/${v.slug}`,
		label: v.lang.toUpperCase()
	}));
}
function VersionStatus({ version }) {
	const lang = version.lang.toUpperCase();
	const auto = version.machine_translated ? ", automatisch übersetzt" : "";
	if (isScheduled(version) && version.published_at) return /* @__PURE__ */ jsxs("span", {
		className: "chip chip--info",
		children: [
			lang,
			": Geplant für ",
			formatSchedule(version.published_at),
			auto
		]
	});
	return version.draft ? /* @__PURE__ */ jsxs("span", {
		className: "chip chip--warning",
		children: [
			lang,
			": Entwurf",
			auto
		]
	}) : /* @__PURE__ */ jsxs("span", {
		className: "chip chip--success",
		children: [
			lang,
			": Veröffentlicht",
			auto
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-blog-cms/pages/Index.astro
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Blog</h1></div>${renderComponent($$result, "BlogsList", BlogsList, {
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
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Blog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Index, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/blog.astro", void 0);
var $$file = "/home/runner/work/tds-admin-frontend/tds-admin-frontend/node_modules/.tds-frontend/routes/blog.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/blog@_@astro
var page = () => blog_exports;
export { page };
