import { useGetProductsQuery } from "~/store/api/productSlice";
import type { Route } from "./+types/home";
import Plp from "~/components/Plp";

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
	return [
		{ title: "New React Router App" },
		{ name: "description", content: "Welcome to React Router!" },
	];
}

export default function Home() {
	const {
		data: productsData,
		isError,
		isLoading,
		error,
	} = useGetProductsQuery();
	if (isLoading) {
		return <p>Loading...</p>;
	}
	if (isError) {
		return <p>Error: {error.toString()}</p>;
	}
	if (!productsData || productsData.length === 0) {
		return <p>No products found.</p>;
	}
	return (
		<>
			<h1>Welcome to React Router!</h1>
			<section className="product-grid">
				{productsData && (
					<>
						{productsData.map((product) => (
							<Plp key={product.id} product={product} />
						))}
					</>
				)}
			</section>
		</>
	);
}
