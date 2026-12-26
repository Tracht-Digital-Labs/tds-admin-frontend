// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-TIOFUDWJ.js
var DOWNLOAD_REVOKE_MS = 1e3;
function downloadUrl(href, filename) {
	const a = document.createElement("a");
	a.href = href;
	a.download = filename;
	a.rel = "noopener";
	a.style.display = "none";
	document.body.appendChild(a);
	a.click();
	a.remove();
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	downloadUrl(url, filename);
	setTimeout(() => URL.revokeObjectURL(url), DOWNLOAD_REVOKE_MS);
}
function downloadText(text, filename, mime = "text/plain;charset=utf-8") {
	downloadBlob(new Blob([text], { type: mime }), filename);
}
export { downloadText as n, downloadBlob as t };
