import { o as __toESM } from "../_runtime.mjs";
import { c as product_cushion_default, d as product_mousepad_default, f as product_mug_default, h as product_tshirt_default, l as product_hoodie_default, m as product_tote_default, n as PRODUCTS, o as printer_hero_default, p as product_sweatshirt_default, r as dtf_film_default, s as product_cap_default, t as PACKAGES, u as product_keychain_default } from "./products-data-BZ1LF3m1.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as motion, n as useTransform, r as useScroll, t as useSpring } from "../_libs/framer-motion.mjs";
import { i as buildSimpleWhatsAppLink, r as CartWidget } from "./CartDrawer-DExgc3nc.mjs";
import { t as Lenis } from "../_libs/lenis.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D5NneJVG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useLenis() {
	(0, import_react.useEffect)(() => {
		const lenis = new Lenis({
			duration: 1.15,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true
		});
		let rafId;
		function raf(time) {
			lenis.raf(time);
			rafId = requestAnimationFrame(raf);
		}
		rafId = requestAnimationFrame(raf);
		return () => {
			cancelAnimationFrame(rafId);
			lenis.destroy();
		};
	}, []);
}
var product_phonecase_default = "/assets/product-phonecase-DlFbBT18.jpg";
function ShopSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "shop",
		className: "relative bg-background py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-[min(1200px,92vw)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-14 max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs tracking-[0.4em] text-cyan-glow",
						children: "07 / THE SHOP"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
						children: "Pick a product, make it yours."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-muted-foreground",
						children: "Every item opens its own page with full details, sizing, and a custom-design option."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: PRODUCTS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-60px"
					},
					transition: {
						duration: .6,
						delay: i % 4 * .08
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/product/$slug",
						params: { slug: p.id },
						className: "group block overflow-hidden rounded-3xl border border-white/10 bg-card shadow-glass transition hover:-translate-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "aspect-square overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.images[0],
								alt: p.title,
								loading: "lazy",
								className: "h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] uppercase tracking-widest text-cyan-glow",
									children: p.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 font-display text-base leading-snug",
									children: p.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 text-sm font-medium text-orange-accent",
									children: p.price === null ? "Contact for price" : `Rs. ${p.price.toLocaleString()}`
								})
							]
						})]
					})
				}, p.id))
			})]
		})
	});
}
function PackagesSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "packages",
		className: "relative bg-background py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-[min(1200px,92vw)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-14 max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs tracking-[0.4em] text-cyan-glow",
							children: "08 / BUNDLES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
							children: "Custom Creation Packages."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-md text-muted-foreground",
							children: "Perfect for gifting, events, or branded merch sets."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:max-w-3xl",
					children: PACKAGES.map((pkg, i) => {
						const msg = `Hi AKD Custom Creation! I'd like to order the *${pkg.name}* (Rs. ${pkg.price.toLocaleString()}). Please share next steps for the 40% advance payment.`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 30
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								margin: "-60px"
							},
							transition: {
								duration: .6,
								delay: i * .1
							},
							className: `relative rounded-3xl glass p-8 ${pkg.badge ? "ring-1 ring-cyan-glow/40" : ""}`,
							children: [
								pkg.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-3 right-6 rounded-full bg-cyan-glow px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-black",
									children: pkg.badge
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-2xl",
									children: pkg.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 font-display text-3xl text-orange-accent",
									children: ["Rs. ", pkg.price.toLocaleString()]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-6 space-y-2",
									children: pkg.items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex justify-between border-b border-white/10 pb-2 text-sm text-foreground/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: ["x", it.qty]
										})]
									}, it.label))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-xs text-muted-foreground",
									children: pkg.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: buildSimpleWhatsAppLink(msg),
									target: "_blank",
									rel: "noopener noreferrer",
									className: "mt-6 block rounded-full bg-gradient-to-br from-orange-accent to-orange-accent/85 px-6 py-3.5 text-center text-sm font-medium text-black shadow-glow-orange transition hover:scale-[1.02]",
									children: "Order on WhatsApp"
								})
							]
						}, pkg.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs text-orange-accent",
					children: "Customized package orders require 40% advance payment."
				})
			]
		})
	});
}
function Loader({ onDone }) {
	const [progress, setProgress] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let p = 0;
		const id = setInterval(() => {
			p += Math.random() * 14 + 6;
			if (p >= 100) {
				p = 100;
				setProgress(100);
				clearInterval(id);
				setTimeout(onDone, 420);
			} else setProgress(p);
		}, 110);
		return () => clearInterval(id);
	}, [onDone]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 1 },
		exit: { opacity: 0 },
		className: "fixed inset-0 z-[100] grid place-items-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-[min(360px,80vw)] text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-8 font-display text-xs tracking-[0.4em] text-muted-foreground",
					children: "AKD CUSTOM CREATION"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-[2px] w-full overflow-hidden rounded-full bg-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						className: "absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-glow to-electric",
						style: { width: `${progress}%` },
						transition: { ease: "easeOut" }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 font-display text-sm text-foreground/80",
					children: [Math.round(progress), "%"]
				})
			]
		})
	});
}
function DustParticles() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-0 overflow-hidden",
		children: Array.from({ length: 28 }).map((_, i) => ({
			id: i,
			left: Math.random() * 100,
			top: Math.random() * 100,
			size: 1 + Math.random() * 2.5,
			delay: Math.random() * 8,
			dur: 8 + Math.random() * 10
		})).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute rounded-full bg-cyan-glow/60 blur-[1px]",
			style: {
				left: `${d.left}%`,
				top: `${d.top}%`,
				width: d.size,
				height: d.size,
				animation: `float-y ${d.dur}s ease-in-out ${d.delay}s infinite`,
				opacity: .35 + Math.random() * .45
			}
		}, d.id))
	});
}
function Nav() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(1200px,92vw)] items-center justify-between rounded-full glass px-5 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "#top",
				className: "font-display text-sm tracking-widest",
				children: ["AKD", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-electric",
					children: "."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden gap-7 text-sm text-muted-foreground md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#process",
						className: "hover:text-foreground transition",
						children: "Process"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#products",
						className: "hover:text-foreground transition",
						children: "Products"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#shop",
						className: "hover:text-foreground transition",
						children: "Shop"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#features",
						className: "hover:text-foreground transition",
						children: "Features"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#contact",
						className: "hover:text-foreground transition",
						children: "Contact"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#contact",
				className: "rounded-full bg-gradient-to-br from-orange-accent to-orange-accent/80 px-4 py-1.5 text-sm font-medium text-black shadow-glow-orange",
				children: "Order Now"
			})
		]
	});
}
function Hero() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
	const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
	const rotate = useTransform(scrollYProgress, [0, 1], [0, 20]);
	const opacity = useTransform(scrollYProgress, [0, .8], [1, 0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		ref,
		className: "relative min-h-[110vh] overflow-hidden bg-hero noise",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DustParticles, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-1/2 top-[-10%] h-[60vh] w-[80vw] -translate-x-1/2 rounded-[50%] bg-electric/20 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto flex min-h-screen w-[min(1200px,92vw)] flex-col items-center pt-32 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .2,
							duration: .8
						},
						className: "mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs tracking-widest text-cyan-glow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-cyan-glow shadow-glow-cyan animate-pulse-glow" }), "PREMIUM DTF PRINTING STUDIO"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
						initial: {
							opacity: 0,
							y: 30
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .35,
							duration: 1
						},
						className: "font-display text-balance text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-tight text-gradient",
						children: [
							"Print Your Ideas ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							" Into ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-electric",
								children: "Reality"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							delay: .6,
							duration: .8
						},
						className: "mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg",
						children: "Premium DTF Printing • Custom Apparel • Fast Delivery • Professional Quality"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 14
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .85,
							duration: .7
						},
						className: "mt-9 flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#contact",
							className: "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-orange-accent to-orange-accent/85 px-7 py-3.5 text-sm font-medium text-black shadow-glow-orange transition hover:scale-[1.03]",
							children: ["Start Printing", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "transition-transform group-hover:translate-x-1",
								children: "→"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#process",
							className: "rounded-full glass px-6 py-3.5 text-sm text-foreground/90 transition hover:bg-white/10",
							children: "See How It Works"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						style: {
							y,
							scale,
							rotate,
							opacity
						},
						className: "relative mt-16 w-full max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -inset-10 bg-electric/20 blur-[100px] animate-pulse-glow" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative overflow-hidden rounded-3xl border border-white/10 shadow-glass",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: printer_hero_default,
										alt: "Premium KTM DTF printer",
										width: 1536,
										height: 1536,
										className: "h-auto w-full object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute left-5 top-5 rounded-2xl glass-strong px-4 py-3 text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-widest text-cyan-glow",
											children: "Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 flex items-center gap-2 font-display text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-cyan-glow animate-pulse-glow" }), "Idle • Ready"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-5 right-5 rounded-2xl glass-strong px-4 py-3 text-right text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-widest text-cyan-glow",
											children: "CMYK + W"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 font-display text-sm",
											children: "1440 dpi"
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-14 mb-10 flex flex-col items-center gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scroll to see the magic" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-8 w-[1px] bg-gradient-to-b from-cyan-glow to-transparent" })]
					})
				]
			})
		]
	});
}
function PrintingSequence() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const filmY = useTransform(scrollYProgress, [.1, .9], ["-30%", "60%"]);
	const headX = useTransform(scrollYProgress, [
		.1,
		.5,
		.9
	], [
		"-40%",
		"40%",
		"-20%"
	]);
	const titleY = useTransform(scrollYProgress, [0, .4], [60, 0]);
	const titleO = useTransform(scrollYProgress, [0, .3], [0, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref,
		className: "relative min-h-[180vh] overflow-hidden bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sticky top-0 flex h-screen items-center overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid w-[min(1200px,92vw)] gap-10 lg:grid-cols-2 lg:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					style: {
						y: titleY,
						opacity: titleO
					},
					className: "relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs tracking-[0.4em] text-cyan-glow",
							children: "01 / THE PRINT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
							children: [
								"Ink meets film. ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								" Magic begins."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-md text-muted-foreground",
							children: "Watch your design come alive as the print head glides across premium DTF film, laying down vibrant, glossy ink with sub-pixel precision."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 grid max-w-md grid-cols-3 gap-3 text-xs",
							children: [
								["1440", "DPI"],
								["4+W", "CMYK"],
								["A3", "Width"]
							].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl glass p-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-lg text-foreground",
									children: v
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-muted-foreground",
									children: l
								})]
							}, l))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto aspect-square w-full max-w-[520px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-3xl bg-gradient-to-b from-electric/15 to-transparent blur-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-full overflow-hidden rounded-3xl border border-white/10 bg-card shadow-glass",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-6 top-6 h-2 rounded-full bg-black/70 shadow-inner" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								style: { x: headX },
								className: "absolute left-1/2 top-10 -translate-x-1/2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-6 w-24 rounded-md bg-gradient-to-b from-zinc-700 to-zinc-900 shadow-[0_8px_24px_rgba(0,0,0,0.6)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-1 h-1 w-16 rounded-full bg-cyan-glow shadow-glow-cyan" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								style: { y: filmY },
								className: "absolute inset-x-10 top-20 overflow-hidden rounded-xl border border-white/10 shadow-glow-cyan",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: dtf_film_default,
									alt: "Printed DTF film",
									width: 1536,
									height: 1024,
									loading: "lazy",
									className: "h-72 w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-widest text-cyan-glow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-cyan-glow animate-pulse-glow" }), "Printing"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Layer 04 / 06" })]
							})
						]
					})]
				})]
			})
		})
	});
}
var productCycle = [
	{
		img: product_tshirt_default,
		name: "T-Shirt",
		tag: "Soft cotton • DTF print"
	},
	{
		img: product_mug_default,
		name: "Ceramic Mug",
		tag: "11oz • Wrap-around"
	},
	{
		img: product_hoodie_default,
		name: "Hoodie",
		tag: "Heavy fleece • Bold print"
	},
	{
		img: product_sweatshirt_default,
		name: "Sweatshirt",
		tag: "Crewneck • All-season"
	},
	{
		img: product_tote_default,
		name: "Tote Bag",
		tag: "Natural canvas"
	},
	{
		img: product_cap_default,
		name: "Cap",
		tag: "Premium twill"
	},
	{
		img: product_mousepad_default,
		name: "Mouse Pad",
		tag: "Pro gaming • Stitched"
	},
	{
		img: product_cushion_default,
		name: "Cushion",
		tag: "Soft poly • Square"
	},
	{
		img: product_phonecase_default,
		name: "Phone Case",
		tag: "Glossy • Edge to edge"
	},
	{
		img: product_keychain_default,
		name: "Keychain",
		tag: "Acrylic • Double-sided"
	}
];
function ProductCycle() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end end"]
	});
	const smooth = useSpring(scrollYProgress, {
		stiffness: 90,
		damping: 22,
		mass: .4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "products",
		ref,
		className: "relative bg-background",
		style: { height: `${productCycle.length * 80}vh` },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 flex h-screen items-center overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/15 blur-[120px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid w-[min(1200px,92vw)] gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs tracking-[0.4em] text-cyan-glow",
						children: "02 / THE TRANSFER"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4.2rem)] font-semibold leading-[1.02] text-gradient",
						children: [
							"One design. ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							" Every surface."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-muted-foreground",
						children: "The same artwork flows from film to fabric, ceramic, canvas, acrylic — each product photoreal, each finish premium."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: productCycle.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductChip, {
							index: i,
							progress: smooth,
							name: p.name
						}, p.name))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto aspect-[4/5] w-full max-w-[460px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-3xl bg-gradient-to-b from-cyan-glow/10 to-transparent blur-2xl animate-pulse-glow" }), productCycle.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductSlide, {
						index: i,
						total: productCycle.length,
						progress: smooth,
						img: p.img,
						name: p.name,
						tag: p.tag
					}, p.name))]
				})]
			})]
		})
	});
}
function ProductChip({ index, progress, name }) {
	const total = productCycle.length;
	const center = (index + .5) / total;
	const active = useTransform(progress, (p) => Math.abs(p - center) < .5 / total);
	const [isActive, setActive] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => active.on("change", (v) => setActive(Boolean(v))), [active]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `rounded-full border px-3 py-1 text-xs transition-all ${isActive ? "border-cyan-glow/60 bg-cyan-glow/10 text-cyan-glow shadow-glow-cyan" : "border-white/10 text-muted-foreground"}`,
		children: name
	});
}
function ProductSlide({ index, total, progress, img, name, tag }) {
	const step = 1 / total;
	const start = index * step;
	const end = start + step;
	const opacity = useTransform(progress, [
		start - step * .5,
		start,
		end,
		end + step * .5
	], [
		0,
		1,
		1,
		0
	]);
	const y = useTransform(progress, [
		start - step * .5,
		start,
		end,
		end + step * .5
	], [
		80,
		0,
		0,
		-80
	]);
	const scale = useTransform(progress, [
		start - step * .5,
		start,
		end,
		end + step * .5
	], [
		.85,
		1,
		1,
		.85
	]);
	const rotate = useTransform(progress, [start, end], [-6, 6]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		style: {
			opacity,
			y,
			scale,
			rotate
		},
		className: "absolute inset-0 flex flex-col items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full overflow-hidden rounded-3xl border border-white/10 bg-card shadow-glass",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: img,
					alt: `Custom printed ${name}`,
					width: 1024,
					height: 1280,
					loading: "lazy",
					className: "aspect-[4/5] w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-4 left-4 right-4 flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-2xl text-foreground",
						children: name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-cyan-glow/90",
						children: tag
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-full glass-strong px-3 py-1 text-[10px] tracking-widest",
						children: [
							String(index + 1).padStart(2, "0"),
							" / ",
							String(total).padStart(2, "0")
						]
					})]
				})
			]
		})
	});
}
function FloatingGallery() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
	const y2 = useTransform(scrollYProgress, [0, 1], [-60, 100]);
	const y3 = useTransform(scrollYProgress, [0, 1], [40, -120]);
	const rot = useTransform(scrollYProgress, [0, 1], [-8, 8]);
	const items = [
		{
			img: product_tshirt_default,
			y: y1,
			col: "md:col-span-2"
		},
		{
			img: product_mug_default,
			y: y2,
			col: ""
		},
		{
			img: product_hoodie_default,
			y: y3,
			col: ""
		},
		{
			img: product_phonecase_default,
			y: y1,
			col: ""
		},
		{
			img: product_cap_default,
			y: y2,
			col: ""
		},
		{
			img: product_tote_default,
			y: y3,
			col: "md:col-span-2"
		},
		{
			img: product_cushion_default,
			y: y1,
			col: ""
		},
		{
			img: product_mousepad_default,
			y: y2,
			col: ""
		},
		{
			img: product_sweatshirt_default,
			y: y3,
			col: ""
		},
		{
			img: product_keychain_default,
			y: y1,
			col: ""
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref,
		className: "relative overflow-hidden bg-background py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mb-16 w-[min(1200px,92vw)] text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs tracking-[0.4em] text-cyan-glow",
				children: "03 / THE GALLERY"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
				children: "A floating world of color."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			style: { rotate: rot },
			className: "mx-auto w-[min(1200px,92vw)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6",
				children: items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					style: { y: it.y },
					className: `group relative overflow-hidden rounded-3xl border border-white/10 bg-card shadow-glass ${it.col}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: it.img,
						alt: "",
						loading: "lazy",
						className: "aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.06]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" })]
				}, i))
			})
		})]
	});
}
var features = [
	{
		icon: "✶",
		title: "Premium DTF Printing",
		text: "Industrial-grade ink stack with white underbase."
	},
	{
		icon: "◉",
		title: "Vibrant Colors",
		text: "Edge-to-edge saturation that stays loud after wash."
	},
	{
		icon: "❖",
		title: "Soft Feel",
		text: "Thin film, flexible hand-feel, no plastic stiffness."
	},
	{
		icon: "⏣",
		title: "Long Lasting",
		text: "60+ washes without cracking or fading."
	},
	{
		icon: "⌬",
		title: "Bulk Orders",
		text: "From 10 to 10,000 pieces with tiered pricing."
	},
	{
		icon: "✈",
		title: "Worldwide Shipping",
		text: "Fast tracked dispatch from our studio."
	}
];
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "features",
		className: "relative bg-background py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-[min(1200px,92vw)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-14 max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs tracking-[0.4em] text-cyan-glow",
					children: "04 / WHY US"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
					children: "Engineered for makers."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
				children: features.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .6,
						delay: i * .08
					},
					className: "group relative overflow-hidden rounded-3xl glass p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-6 inline-grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-electric/30 to-cyan-glow/10 text-2xl text-cyan-glow shadow-glow-cyan",
							children: f.icon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xl",
							children: f.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: f.text
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-electric/10 blur-3xl opacity-0 transition group-hover:opacity-100" })
					]
				}, f.title))
			})]
		})
	});
}
var steps = [
	{
		n: "01",
		t: "Upload Design",
		d: "Send us your artwork — PNG, AI, PSD, or sketch on paper."
	},
	{
		n: "02",
		t: "KTM Printer Prints",
		d: "Industrial DTF press lays vibrant ink on premium film."
	},
	{
		n: "03",
		t: "Heat Press Process",
		d: "Cured at the perfect temperature for a bonded, soft finish."
	},
	{
		n: "04",
		t: "Finished Product",
		d: "Quality checked, packed and shipped worldwide."
	}
];
function Process() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "process",
		className: "relative bg-background py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-[min(1200px,92vw)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-16 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs tracking-[0.4em] text-cyan-glow",
					children: "05 / THE PROCESS"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
					children: "Four steps. Endless ideas."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative grid gap-6 md:grid-cols-2 lg:grid-cols-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-8 top-12 hidden h-px bg-gradient-to-r from-transparent via-cyan-glow/40 to-transparent lg:block" }), steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 40
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .6,
						delay: i * .12
					},
					className: "relative rounded-3xl glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-5 grid size-12 place-items-center rounded-full bg-background ring-1 ring-cyan-glow/40 font-display text-sm text-cyan-glow shadow-glow-cyan",
							children: s.n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg",
							children: s.t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: s.d
						})
					]
				}, s.n))]
			})]
		})
	});
}
var testimonials = [
	{
		name: "Hassan R.",
		role: "Streetwear brand owner",
		text: "The print quality is honestly unreal. Bulk orders came in early and the colors hold after countless washes."
	},
	{
		name: "Aisha M.",
		role: "Independent designer",
		text: "I send my files and they handle the rest. Soft hand-feel and zero cracking — exactly what my clients ask for."
	},
	{
		name: "Daniel K.",
		role: "Event organizer",
		text: "200 custom hoodies in 4 days. Crisp prints, premium packaging, and shipped worldwide without a hitch."
	}
];
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative bg-background py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-[min(1200px,92vw)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-14 max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs tracking-[0.4em] text-cyan-glow",
					children: "06 / TRUSTED"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-balance text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] text-gradient",
					children: "Made for ambitious creators."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 md:grid-cols-3",
				children: testimonials.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .7,
						delay: i * .1
					},
					className: "group rounded-3xl glass p-7 hover:bg-white/[0.06] transition",
					style: { animationDelay: `${i * .4}s` },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-cyan-glow",
							children: "★★★★★"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-foreground/90 leading-relaxed",
							children: [
								"\"",
								t.text,
								"\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-10 place-items-center rounded-full bg-gradient-to-br from-electric/40 to-cyan-glow/20 font-display text-sm",
								children: t.name[0]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-sm",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: t.role
							})] })]
						})
					]
				}, t.name))
			})]
		})
	});
}
function FinalCTA() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const scale = useTransform(scrollYProgress, [0, 1], [.85, 1.1]);
	const rot = useTransform(scrollYProgress, [0, 1], [-10, 10]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "contact",
		ref,
		className: "relative overflow-hidden bg-background py-40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/25 blur-[140px] animate-pulse-glow" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DustParticles, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: {
					scale,
					rotate: rot
				},
				className: "pointer-events-none absolute inset-0 mx-auto grid w-[min(1200px,92vw)] grid-cols-3 place-items-center opacity-30",
				children: [
					product_tshirt_default,
					product_mug_default,
					product_hoodie_default,
					product_cap_default,
					product_phonecase_default,
					product_tote_default
				].map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: img,
					alt: "",
					loading: "lazy",
					className: "size-32 rounded-2xl object-cover blur-[1px] md:size-40",
					style: { transform: `translateY(${(i % 2 ? -1 : 1) * 30}px)` }
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto w-[min(900px,92vw)] text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h2, {
						initial: {
							opacity: 0,
							y: 30
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: { once: true },
						transition: { duration: .9 },
						className: "font-display text-balance text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-[0.98] text-gradient",
						children: [
							"Bring Your Designs ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-electric",
								children: "To Life"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-6 max-w-lg text-muted-foreground",
						children: "Message us on WhatsApp or email — we'll quote, print, and ship."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-9 flex flex-wrap justify-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://wa.me/923487390735",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "rounded-full bg-gradient-to-br from-orange-accent to-orange-accent/85 px-8 py-4 text-sm font-medium text-black shadow-glow-orange transition hover:scale-[1.03]",
							children: "Order Now"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:akdcustomcreation23@gmail.com",
							className: "rounded-full glass px-8 py-4 text-sm transition hover:bg-white/10",
							children: "Email Us"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-12 grid max-w-xl gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://wa.me/923487390735",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "rounded-2xl glass p-5 text-left transition hover:bg-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase tracking-widest text-cyan-glow",
								children: "WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-display text-base",
								children: "+92 348 7390735"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "mailto:akdcustomcreation23@gmail.com",
							className: "rounded-2xl glass p-5 text-left transition hover:bg-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase tracking-widest text-cyan-glow",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-display text-base break-all",
								children: "akdcustomcreation23@gmail.com"
							})]
						})]
					})
				]
			})
		]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-white/5 bg-background py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-[min(1200px,92vw)] flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" AKD Custom Creation. All rights reserved."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "mailto:akdcustomcreation23@gmail.com",
					className: "hover:text-foreground transition",
					children: "akdcustomcreation23@gmail.com"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-cyan-glow animate-pulse-glow" }), "Studio operating worldwide"]
				})
			]
		})
	});
}
function Home() {
	useLenis();
	const [loading, setLoading] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader, { onDone: () => setLoading(false) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartWidget, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintingSequence, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCycle, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingGallery, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagesSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Process, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Home as component };
