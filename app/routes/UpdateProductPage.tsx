import { useState } from "react";
import { useFormStatus } from "react-dom";

interface FormErrors {
	title: string | null;
	price: string | null;
	description: string | null;
	category: string | null;
	image: string | null;
}

export default function UpdateProductPage() {
	const { pending } = useFormStatus();

	const [formError, setFormError] = useState<FormErrors>({
		title: null,
		price: null,
		description: null,
		category: null,
		image: null,
	});

	function handleFormSubmission(formData: FormData) {
		const formValues = Object.fromEntries(formData.entries());
		for (const value in formValues) {
			if (!formValues[value]) {
				setFormError((prev) => ({
					...prev,
					[value]: `${value} is required`,
				}));
				return;
			}
		}
	}

	return (
		<form action={handleFormSubmission} noValidate>
			<label>
				Title:
				<input type="text" name="title" required />
			</label>
			<label>
				Price:
				<input type="number" name="price" required />
			</label>
			<label>
				Description:
				<textarea name="description" required />
			</label>
			<label>
				Category:
				<input type="text" name="category" required />
			</label>
			<label>
				Image URL:
				<input type="text" name="image" required />
			</label>
			<button type="submit" disabled={pending}>
				{pending ? "Updating..." : "Update Product"}
			</button>
		</form>
	);
}
