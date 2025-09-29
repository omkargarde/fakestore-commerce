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
		route("/update", "routes/UpdateProductPage.tsx"),
	]),
] satisfies RouteConfig;
