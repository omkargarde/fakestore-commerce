import { Link } from "react-router";
import type { Product } from "~/types/product.model";

export default function ProductListing({ product }: { product: Product }) {
	const { id, title, image, price } = product;

	return (
		<Link to={`/product/${id}`}>
			<article key={id}>
				<img src={image} alt={title} />
				<header>
					<h3>{title}</h3>
				</header>
				<footer>
					<p>
						{price.toLocaleString("en-IN", {
							style: "currency",
							currency: "INR",
						})}
					</p>
				</footer>
				{/* TODO: display only when user role is admin */}
				<Link to={`/product/update-product/${id}`}>Edit</Link>
			</article>
		</Link>
	);
}
