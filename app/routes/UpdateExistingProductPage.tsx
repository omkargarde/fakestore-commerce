import type { FormEvent } from 'react'
import type { ProductFormData } from '~/types/product.model'
import { useRef, useState } from 'react'
import z from 'zod'
import { usePutUpdateExistingProductMutation } from '~/store/api/productSlice'
import { ProductFormSchema } from '~/types/product.model'

export default function UpdateExistingProductPage() {
  const [updateExistingProduct, { isLoading, isSuccess, isError, error }]
    = usePutUpdateExistingProductMutation()

  const [formError, setFormError]
    = useState<z.core.$ZodFlattenedError<ProductFormData> | null>(null)

  const formRef = useRef<HTMLFormElement | null>(null)

  function handleFormSubmission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const formValues = Object.fromEntries(formData.entries())
    const result = ProductFormSchema.safeParse(formValues)

    if (!result.success) {
      setFormError(z.flattenError(result.error))
    }
    else {
      const newProduct = { id: Date.now(), ...result.data }
      updateExistingProduct(newProduct)
      e.currentTarget.reset()
      setFormError(null)
    }
  }

  return (
    <section className="form">
      <header>
        <h3>Update Existing Product</h3>
      </header>
      {isSuccess && <p>Product updated successfully!</p>}
      {isError && (
        <p className="error">
          Error updating product:
          {error.toString()}
        </p>
      )}

      <form onSubmit={handleFormSubmission} noValidate ref={formRef}>
        <label>
          Title:
          <input type="text" name="title" placeholder="EnterTitle" />
          {formError?.fieldErrors.title && (
            <p className="error">{formError.fieldErrors.title}</p>
          )}
        </label>
        <label>
          Price:
          <input type="number" name="price" placeholder="Enter Price" />
          {formError?.fieldErrors.price && (
            <p className="error">{formError.fieldErrors.price}</p>
          )}
        </label>
        <label>
          Description:
          <textarea name="description" placeholder="Enter Description" />
          {formError?.fieldErrors.description && (
            <p className="error">{formError.fieldErrors.description}</p>
          )}
        </label>
        <label>
          Category:
          <input type="text" name="category" placeholder="Enter Category" />
          {formError?.fieldErrors.category && (
            <p className="error">{formError.fieldErrors.category}</p>
          )}
        </label>
        <label>
          Image URL:
          <input type="text" name="image" placeholder="Enter Image URL" />
          {formError?.fieldErrors.image && (
            <p className="error">{formError.fieldErrors.image}</p>
          )}
        </label>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Updating...' : 'Update'}
        </button>
        <button
          type="reset"
          disabled={isLoading}
          onClick={() => {
            setFormError(null)
            formRef.current?.reset()
          }}
        >
          Reset
        </button>
      </form>
    </section>
  )
}
