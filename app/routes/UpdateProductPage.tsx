import { useState, type FormEvent } from "react";
import { z } from "zod";
import { usePostAddNewProductMutation } from "~/store/api/productSlice";

const ProductFormSchema = z.object({
	title: z.string().trim().min(1, { message: "Title is required" }),
	price: z.coerce
		.number()
		.positive({ message: "Price must be a positive number" }),
	description: z.string().trim().min(1, { message: "Description is required" }),

	category: z.string().trim().min(1, { message: "Category is required" }),
	image: z.string().url({ message: "Valid image URL required" }),
});

type FormErrors = z.inferFormattedError<typeof ProductFormSchema> | null;

export default function UpdateProductPage() {
	const [AddNewProduct, { isLoading, isSuccess, isError, error }] =
		usePostAddNewProductMutation();

	const [formError, setFormError] = useState<FormErrors>(null);

	function handleFormSubmission(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const formValues = Object.fromEntries(formData.entries());
		const result = ProductFormSchema.safeParse(formValues);

		if (!result.success) {
			setFormError(result.error.format());
		} else {
			setFormError(null);
			const newProduct = { id: Date.now(), ...result.data };
			AddNewProduct(newProduct);
			e.currentTarget.reset();
		}
	}
	return (
		<>
			<h3>Add new product</h3>
			{isSuccess && <p>Product updated successfully!</p>}
			{isError && <p>Error updating product: {error.toString()}</p>}
			<form onSubmit={handleFormSubmission} noValidate>
				<label>
					Title:
					<input type="text" name="title" />
					{formError?.title && <span>{formError.title._errors[0]}</span>}
				</label>
				<label>
					Price:
					<input type="number" name="price" />
					{formError?.price && <span>{formError.price._errors[0]}</span>}
				</label>
				<label>
					Description:
					<textarea name="description" />
					{formError?.description && (
						<span>{formError.description._errors[0]}</span>
					)}
				</label>
				<label>
					Category:
					<input type="text" name="category" />
					{formError?.category && <span>{formError.category._errors[0]}</span>}
				</label>
				<label>
					Image URL:
					<input type="text" name="image" />
					{formError?.image && <span>{formError.image._errors[0]}</span>}
				</label>
				<button type="submit" disabled={isLoading}>
					{isLoading ? "Updating..." : "Update"}
				</button>
			</form>
		</>
	);
}
