import { G as formatDateTime, q as parseDate } from "./Layout_BzWuQkVx.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-ext-contact-tickets/islands/Timestamp.tsx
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
export { Timestamp as t };
