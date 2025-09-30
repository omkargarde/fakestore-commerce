import { useState } from "react";

interface FormErrors {
	title: string | null;
	price: string | null;
	description: string | null;
	category: string | null;
	image: string | null;
}

function validateTitle(title: string): string | null {
	if (typeof title !== "string" || !title.trim()) {
		return "Title is required";
	}
	return null;
}
function validatePrice(price: string): string | null {
	const priceValue = typeof price === "string" ? parseFloat(price) : NaN;
	if (isNaN(priceValue) || priceValue <= 0) {
		return "Price must be a positive number";
	}
	return null;
}
function validateDescription(description: string): string | null {
	if (typeof description !== "string" || !description.trim()) {
		return "Description is required";
	}
	return null;
}
function validateCategory(category: string): string | null {
	if (typeof category !== "string" || !category.trim()) {
		return "Category is required";
	}
	return null;
}
function validateImage(image: string): string | null {
	if (typeof image !== "string" || !/^https?:\/\/.+/.test(image)) {
		return "Valid image URL required";
	}
	return null;
}

export default function UpdateProductPage() {
	const [formError, setFormError] = useState<FormErrors>({
		title: null,
		price: null,
		description: null,
		category: null,
		image: null,
	});

	function handleFormSubmission(formData: FormData) {
		// const formValues = Object.fromEntries(formData);
		const formValues = Object.fromEntries(formData.entries());
		const errors: FormErrors = {
			title: validateTitle(formValues.title as string),
			price: validatePrice(formValues.price as string),
			description: validateDescription(formValues.description as string),
			category: validateCategory(formValues.category as string),
			image: validateImage(formValues.image as string),
		};

		setFormError(errors);

		const hasError = Object.values(errors).some((err) => err !== null);
		if (!hasError) {
			console.log(formValues);
			// Proceed with form submission logic (API call, etc.)
		}
	}
	return (
		<form action={handleFormSubmission} noValidate>
			<label>
				Title:
				<input type="text" name="title" required />
				{formError.title && <span>{formError.title}</span>}
			</label>
			<label>
				Price:
				<input type="number" name="price" required />
				{formError.price && <span>{formError.price}</span>}
			</label>
			<label>
				Description:
				<textarea name="description" required />
				{formError.description && <span>{formError.description}</span>}
			</label>
			<label>
				Category:
				<input type="text" name="category" required />
				{formError.category && <span>{formError.category}</span>}
			</label>
			<label>
				Image URL:
				<input type="text" name="image" required />
				{formError.image && <span>{formError.image}</span>}
			</label>
			<button type="submit">Update</button>
		</form>
	);
}
