import { i as getProduct } from "./products-data-BZ1LF3m1.mjs";
import { f as lazyRouteComponent, k as notFound, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-BYizuQ_3.js
var $$splitNotFoundComponentImporter = () => import("./product._slug-3gb8FyOV.mjs");
var $$splitComponentImporter = () => import("./product._slug-0KpZVhku.mjs");
var Route = createFileRoute("/product/$slug")({
	loader: ({ params }) => {
		const product = getProduct(params.slug);
		if (!product) throw notFound();
		return { product };
	},
	head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.product.title ?? "Product"} — AKD Custom Creation` }, {
		name: "description",
		content: loaderData?.product.description ?? "Premium custom printed product."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
