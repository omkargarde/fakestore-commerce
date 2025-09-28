import { useParams } from "react-router";
import type { Route } from "./+types/ProductDetailsPage";
export default function ProductDetailsPage() {
	const params = useParams<Route.MetaArgs>();
	return (
		<div className="container-fluid">
			<h1>Product Details Page</h1>
			<p>Product ID: {params.productId}</p>
		</div>
	);
}
