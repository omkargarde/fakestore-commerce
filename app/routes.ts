import {
	type RouteConfig,
	index,
	prefix,
	route,
} from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	...prefix("product", [
		route("/:productId", "routes/ProductDetailsPage.tsx"),
		route("/new-product", "routes/AddNewProductPage.tsx"),
		route("/update-product/:productId", "routes/UpdateExistingProductPage.tsx"),
	]),
] satisfies RouteConfig;
