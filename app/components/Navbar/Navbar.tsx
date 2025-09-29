import { Link } from "react-router";

export default function Navbar() {
	return (
		<nav>
			<ul>
				<li>
					<strong>
						<Link to={"/"}>Acme Corp</Link>
					</strong>
				</li>
			</ul>
			<ul>
				<li>
					<Link to="/product/update">Update</Link>
				</li>
				<li>
					<a href="#">Services</a>
				</li>
				<li>
					<a href="#">Products</a>
				</li>
			</ul>
		</nav>
	);
}
