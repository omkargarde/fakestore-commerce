import { useState, type FormEvent } from "react";
import { z } from "zod";
import { usePostAddNewProductMutation } from "~/store/api/productSlice";

const ProductFormSchema = z.object({
	title: z.string().trim().min(1),
	price: z.coerce.number().positive(),
	description: z.string().trim().min(1),
	category: z.string().trim().min(1),
	image: z.url(),
});

type ProductFormData = z.infer<typeof ProductFormSchema>;

export default function UpdateProductPage() {
	const [AddNewProduct, { isLoading, isSuccess, isError, error }] =
		usePostAddNewProductMutation();

	const [formError, setFormError] =
		useState<z.core.$ZodFlattenedError<ProductFormData> | null>(null);

	function handleFormSubmission(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const formValues = Object.fromEntries(formData.entries());
		const result = ProductFormSchema.safeParse(formValues);

		if (!result.success) {
			setFormError(z.flattenError(result.error));
		} else {
			const newProduct = { id: Date.now(), ...result.data };
			AddNewProduct(newProduct);
			e.currentTarget.reset();
			setFormError(null);
		}
	}
	return (
		<>
			<h3>Add new product</h3>
			{isSuccess && <p>Product updated successfully!</p>}
			{isError && <p>Error updating product: {error.toString()}</p>}
			{/* Display Zod errors for each field */}

			<form onSubmit={handleFormSubmission} noValidate>
				<label>
					Title:
					<input type="text" name="title" />
					{formError?.fieldErrors.title && (
						<span>{formError.fieldErrors.title}</span>
					)}
				</label>
				<label>
					Price:
					<input type="number" name="price" />
					{formError?.fieldErrors.price && (
						<span>{formError.fieldErrors.price}</span>
					)}
				</label>
				<label>
					Description:
					<textarea name="description" />
					{formError?.fieldErrors.description && (
						<span>{formError.fieldErrors.description}</span>
					)}
				</label>
				<label>
					Category:
					<input type="text" name="category" />
					{formError?.fieldErrors.category && (
						<span>{formError.fieldErrors.category}</span>
					)}
				</label>
				<label>
					Image URL:
					<input type="text" name="image" />
					{formError?.fieldErrors.image && (
						<span>{formError.fieldErrors.image}</span>
					)}
				</label>
				<button type="submit" disabled={isLoading}>
					{isLoading ? "Updating..." : "Update"}
				</button>
			</form>
		</>
	);
}
