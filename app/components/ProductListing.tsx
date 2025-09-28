import { useNavigate } from "react-router";
import type { Product } from "~/store/api/productSlice";

export default function ProductListing({ product }: { product: Product }) {
	const { id, title, image, price } = product;
	const navigate = useNavigate();

	function handleClick() {
		navigate(`/product/${id}`);
	}
	return (
		<article key={id} onClick={handleClick}>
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
		</article>
	);
}
