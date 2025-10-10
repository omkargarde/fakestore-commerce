import type { Product } from '~/types/product.model'
import { Link } from 'react-router'
import { useDeleteRemoveProductMutation } from '~/store/api/productSlice'

export default function ProductListing({ product }: { product: Product }) {
  const { id, title, image, price } = product
  const [deleteProduct, { isLoading }] = useDeleteRemoveProductMutation()

  function handleDeleteProduct(productId: number) {
    deleteProduct(productId)
  }

  return (
    <article key={id}>
      <Link to={`/product/${id}`}>
        <img src={image} alt={title} />
        <header>
          <h3>{title}</h3>
        </header>
      </Link>
      <footer>
        <p>
          {price.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
          })}
        </p>
        {/* TODO: display only when user role is admin */}
        <div>
          <Link to={`/product/update-product/${id}`}>
            <button type="button">Edit</button>
          </Link>
          <button type="button" onClick={() => handleDeleteProduct(id)} disabled={isLoading}>
            Delete
          </button>
        </div>
      </footer>
    </article>
  )
}
