import { o as __toESM } from "../_runtime.mjs";
import { a as getRelated } from "./products-data-BZ1LF3m1.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route } from "./product._slug-BYizuQ_3.mjs";
import { a as useCart, i as buildSimpleWhatsAppLink, n as AKD_WHATSAPP_DISPLAY, r as CartWidget, t as AKD_EMAIL } from "./CartDrawer-DExgc3nc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-0KpZVhku.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Stars({ rating }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-cyan-glow",
		children: ["★".repeat(rating), "☆".repeat(5 - rating)]
	});
}
function ProductPage() {
	const { product } = Route.useLoaderData();
	const related = getRelated(product);
	const { add } = useCart();
	const fileInputRef = (0, import_react.useRef)(null);
	const [mainImage, setMainImage] = (0, import_react.useState)(product.images[0]);
	const [qty, setQty] = (0, import_react.useState)(1);
	const [size, setSize] = (0, import_react.useState)(product.sizes?.[0]);
	const [method, setMethod] = (0, import_react.useState)(product.methods?.[0]);
	const [designType, setDesignType] = (0, import_react.useState)("same");
	const [note, setNote] = (0, import_react.useState)("");
	const [fileName, setFileName] = (0, import_react.useState)(null);
	const [added, setAdded] = (0, import_react.useState)(false);
	function buildCartItem() {
		return {
			productId: product.id,
			title: product.title,
			image: product.images[0],
			unitPrice: product.price,
			qty,
			size,
			method,
			designType,
			note: [note, fileName ? `Artwork file: ${fileName}` : ""].filter(Boolean).join(" | ")
		};
	}
	function handleAddToCart() {
		add(buildCartItem());
		setAdded(true);
		setTimeout(() => setAdded(false), 1800);
	}
	function handleBuyNow() {
		add(buildCartItem());
		const msg = buildSimpleWhatsAppLink(`Hi AKD Custom Creation! I'd like to order:\n\n• ${product.title} x${qty}${size ? ` — Size: ${size}` : ""}${method ? ` — Method: ${method}` : ""} — ${designType === "custom" ? "Custom design" : "Same as shown design"}${note ? ` (Note: ${note})` : ""} — ${product.price === null ? "Price on request" : `Rs. ${(product.price * qty).toLocaleString()}`}\n\nPlease confirm and share advance payment details if customized.`);
		window.open(msg, "_blank");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-background pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartWidget, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-0 z-30 border-b border-white/5 bg-background/80 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-[min(1200px,92vw)] items-center justify-between py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "font-display text-sm tracking-widest",
						children: ["AKD", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-electric",
							children: "."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-sm text-muted-foreground hover:text-foreground transition",
						children: "← Back to Shop"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-[min(1200px,92vw)] pt-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-12 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "aspect-square overflow-hidden rounded-3xl border border-white/10 bg-card shadow-glass",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: mainImage,
								alt: product.title,
								className: "h-full w-full object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex gap-3",
							children: product.images.map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setMainImage(img),
								className: `size-16 overflow-hidden rounded-xl border-2 transition ${mainImage === img ? "border-cyan-glow" : "border-white/10 opacity-60"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: img,
									alt: "",
									className: "h-full w-full object-cover"
								})
							}, img))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs tracking-[0.3em] text-cyan-glow uppercase",
								children: product.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-display text-balance text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-tight text-gradient",
								children: product.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 font-display text-2xl text-orange-accent",
								children: product.price === null ? "Contact for price" : `Rs. ${product.price.toLocaleString()}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground",
								children: product.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2",
								children: product.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-sm text-foreground/90",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-cyan-glow",
											children: "✔"
										}),
										" ",
										f
									]
								}, f))
							}),
							product.sizes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-7",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground",
									children: "Available Size"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: product.sizes.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setSize(s),
										className: `rounded-full px-4 py-2 text-sm transition ${size === s ? "bg-electric text-black" : "glass text-foreground/80 hover:bg-white/10"}`,
										children: s
									}, s))
								})]
							}),
							product.methods && product.methods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground",
									children: "Printing Method"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: product.methods.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setMethod(m),
										className: `rounded-full px-4 py-2 text-sm transition ${method === m ? "bg-cyan-glow text-black" : "glass text-foreground/80 hover:bg-white/10"}`,
										children: m
									}, m))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground",
										children: "Design"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setDesignType("same"),
											className: `rounded-full px-4 py-2 text-sm transition ${designType === "same" ? "bg-electric text-black" : "glass text-foreground/80 hover:bg-white/10"}`,
											children: "Same as shown design"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setDesignType("custom"),
											className: `rounded-full px-4 py-2 text-sm transition ${designType === "custom" ? "bg-electric text-black" : "glass text-foreground/80 hover:bg-white/10"}`,
											children: "Customize my own design"
										})]
									}),
									designType === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 rounded-2xl glass p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => fileInputRef.current?.click(),
												className: "rounded-full glass-strong px-5 py-2.5 text-xs font-medium hover:bg-white/10 transition",
												children: "📎 Upload Artwork"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: fileInputRef,
												type: "file",
												accept: "image/*,.pdf,.ai,.psd",
												className: "hidden",
												onChange: (e) => setFileName(e.target.files?.[0]?.name ?? null)
											}),
											fileName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-3 text-xs text-cyan-glow",
												children: [fileName, " attached"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-[11px] text-muted-foreground",
												children: "File is just noted here — please also send the actual artwork on WhatsApp after ordering."
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground",
									children: "Order Notes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: note,
									onChange: (e) => setNote(e.target.value),
									placeholder: "Color preference, design idea, deadline, or any special instruction...",
									className: "min-h-[80px] w-full rounded-2xl glass p-4 text-sm outline-none placeholder:text-muted-foreground/60 focus:ring-1 focus:ring-cyan-glow/50"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-medium uppercase tracking-widest text-muted-foreground",
									children: "Quantity"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-full glass px-3 py-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setQty((q) => Math.max(1, q - 1)),
											className: "grid size-7 place-items-center rounded-full hover:bg-white/10",
											children: "−"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-6 text-center font-display",
											children: qty
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setQty((q) => q + 1),
											className: "grid size-7 place-items-center rounded-full hover:bg-white/10",
											children: "+"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleAddToCart,
										className: "rounded-full glass px-6 py-3.5 text-sm font-medium transition hover:bg-white/10",
										children: added ? "Added ✓" : "Add to Cart 🛒"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleBuyNow,
										className: "rounded-full bg-gradient-to-br from-electric to-cyan-glow px-6 py-3.5 text-sm font-medium text-black shadow-glow-cyan transition hover:scale-[1.02]",
										children: "Buy Now"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: buildSimpleWhatsAppLink(`Hi AKD Custom Creation! I'm interested in *${product.title}*. Can you share more details?`),
										target: "_blank",
										rel: "noopener noreferrer",
										className: "rounded-full bg-gradient-to-br from-orange-accent to-orange-accent/85 px-6 py-3.5 text-sm font-medium text-black shadow-glow-orange transition hover:scale-[1.02]",
										children: "Order on WhatsApp"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-[11px] text-orange-accent",
								children: "Customized design orders require 40% advance payment."
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs tracking-[0.4em] text-cyan-glow",
								children: "CUSTOMER REVIEWS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-display text-2xl",
								children: "What buyers say"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 grid gap-4 sm:grid-cols-2",
								children: product.reviews.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl glass p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { rating: r.rating }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-3 text-sm text-foreground/90",
											children: [
												"\"",
												r.text,
												"\""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 font-display text-sm",
											children: r.name
										})
									]
								}, i))
							})
						]
					}),
					related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs tracking-[0.4em] text-cyan-glow",
								children: "RELATED PRODUCTS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-display text-2xl",
								children: "You may also like"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 grid gap-5 sm:grid-cols-3",
								children: related.map((rp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/product/$slug",
									params: { slug: rp.id },
									className: "group block overflow-hidden rounded-3xl border border-white/10 bg-card shadow-glass transition hover:-translate-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-square overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: rp.images[0],
											alt: rp.title,
											className: "h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-sm",
											children: rp.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-xs text-orange-accent",
											children: rp.price === null ? "Contact for price" : `Rs. ${rp.price.toLocaleString()}`
										})]
									})]
								}, rp.id))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-24 grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildSimpleWhatsAppLink(`Hi AKD Custom Creation! I have a question about ${product.title}.`),
							target: "_blank",
							rel: "noopener noreferrer",
							className: "rounded-2xl glass p-5 text-left transition hover:bg-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase tracking-widest text-cyan-glow",
								children: "WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-display text-base",
								children: AKD_WHATSAPP_DISPLAY
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${AKD_EMAIL}`,
							className: "rounded-2xl glass p-5 text-left transition hover:bg-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase tracking-widest text-cyan-glow",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-display text-base break-all",
								children: AKD_EMAIL
							})]
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { ProductPage as component };
