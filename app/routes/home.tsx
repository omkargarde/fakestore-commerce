import type { Route } from "./+types/home";

// oxlint-disable-next-line no-empty-pattern
export function meta({}: Route.MetaArgs) {
	return [
		{ title: "New React Router App" },
		{ name: "description", content: "Welcome to React Router!" },
	];
}

export default function Home() {
	return (
		<>
			
				<h1>Welcome to React Router!</h1>
			
		</>
	);
}
