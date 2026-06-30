import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as AnimatePresence, i as motion } from "../_libs/framer-motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CartDrawer-DExgc3nc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WHATSAPP_NUMBER = "923487390735";
var items = [];
var listeners = /* @__PURE__ */ new Set();
function emit() {
	listeners.forEach((l) => l());
}
var cartStore = {
	subscribe(listener) {
		listeners.add(listener);
		return () => listeners.delete(listener);
	},
	getSnapshot() {
		return items;
	},
	add(item) {
		items = [...items, item];
		emit();
	},
	remove(index) {
		items = items.filter((_, i) => i !== index);
		emit();
	},
	clear() {
		items = [];
		emit();
	}
};
function useCart() {
	const cartItems = (0, import_react.useSyncExternalStore)(cartStore.subscribe, cartStore.getSnapshot, () => []);
	return {
		items: cartItems,
		count: cartItems.reduce((sum, i) => sum + i.qty, 0),
		total: cartItems.reduce((sum, i) => sum + (i.unitPrice ?? 0) * i.qty, 0),
		hasOnRequest: cartItems.some((i) => i.unitPrice === null),
		add: cartStore.add,
		remove: cartStore.remove,
		clear: cartStore.clear
	};
}
function formatLine(item) {
	const parts = [`${item.title} x${item.qty}`];
	if (item.size) parts.push(`Size: ${item.size}`);
	if (item.method) parts.push(`Method: ${item.method}`);
	parts.push(item.designType === "custom" ? "Custom design" : "Same as shown design");
	if (item.note) parts.push(`Note: ${item.note}`);
	const price = item.unitPrice === null ? "Price on request" : `Rs. ${(item.unitPrice * item.qty).toLocaleString()}`;
	return `• ${parts.join(" — ")} — ${price}`;
}
function buildWhatsAppLink(cartItems, extraText) {
	const lines = ["Hi AKD Custom Creation! I'd like to place an order:", ""];
	cartItems.forEach((item) => lines.push(formatLine(item)));
	const total = cartItems.reduce((sum, i) => sum + (i.unitPrice ?? 0) * i.qty, 0);
	lines.push("", `Total: Rs. ${total.toLocaleString()}`);
	if (extraText) lines.push("", extraText);
	lines.push("", "Please confirm and share advance payment details if customized.");
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
function buildSimpleWhatsAppLink(text) {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
var AKD_WHATSAPP_DISPLAY = "+92 348 7390735";
var AKD_EMAIL = "akdcustomcreation23@gmail.com";
function CartWidget() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { items, count, total, hasOnRequest, remove, clear } = useCart();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: () => setOpen(true),
		className: "fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full glass-strong text-foreground shadow-glow-cyan transition hover:bg-white/10",
		"aria-label": "Open cart",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xl",
			children: "🛒"
		}), count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-orange-accent text-[11px] font-semibold text-black",
			children: count
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		onClick: () => setOpen(false),
		className: "fixed inset-0 z-[60] bg-black/60"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: { x: "100%" },
		animate: { x: 0 },
		exit: { x: "100%" },
		transition: {
			type: "tween",
			duration: .35,
			ease: "easeOut"
		},
		className: "fixed inset-y-0 right-0 z-[70] flex w-[min(420px,92vw)] flex-col border-l border-white/10 bg-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-white/10 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-lg",
					children: "Your Cart"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setOpen(false),
					className: "text-xl text-muted-foreground hover:text-foreground",
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto p-5",
				children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-20 text-center text-sm text-muted-foreground",
					children: "Your cart is empty."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3 rounded-2xl glass p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.image,
								alt: item.title,
								className: "size-16 rounded-xl object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 text-xs text-muted-foreground",
										children: [
											"Qty ",
											item.qty,
											item.size ? ` · ${item.size}` : "",
											item.method ? ` · ${item.method}` : "",
											" ·",
											" ",
											item.designType === "custom" ? "Custom design" : "Same design"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-xs font-medium text-orange-accent",
										children: item.unitPrice === null ? "Price on request" : `Rs. ${(item.unitPrice * item.qty).toLocaleString()}`
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => remove(idx),
								className: "self-start text-xs text-muted-foreground underline hover:text-foreground",
								children: "Remove"
							})
						]
					}, idx))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-white/10 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center justify-between text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Rs. ",
							total.toLocaleString(),
							" ",
							hasOnRequest && "+ items on request"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-[11px] text-orange-accent",
						children: "Customized orders require 40% advance payment."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: buildWhatsAppLink(items),
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: () => {
							if (items.length === 0) return;
						},
						className: `block rounded-full bg-gradient-to-br from-orange-accent to-orange-accent/85 px-6 py-3.5 text-center text-sm font-medium text-black shadow-glow-orange transition hover:scale-[1.02] ${items.length === 0 ? "pointer-events-none opacity-40" : ""}`,
						children: "Order Now via WhatsApp"
					}),
					items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: clear,
						className: "mt-3 w-full text-center text-xs text-muted-foreground underline hover:text-foreground",
						children: "Clear cart"
					})
				]
			})
		]
	})] }) })] });
}
//#endregion
export { useCart as a, buildSimpleWhatsAppLink as i, AKD_WHATSAPP_DISPLAY as n, CartWidget as r, AKD_EMAIL as t };
