import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("/product/:productId", "routes/ProductDetailsPage.tsx"),
] satisfies RouteConfig;
