import { useParams } from 'react-router'
import ProductListing from '~/components/ProductListing'
import { useGetProductsByIdQuery } from '~/store/api/productSlice'

export default function ProductDetailsPage() {
  const params = useParams()

  const {
    data: productData,
    isLoading,
    isError,
    error,
  } = useGetProductsByIdQuery(Number(params.productId))

  if (isLoading) {
    return <p>Loading...</p>
  }
  if (isError) {
    return (
      <p>
        Error:
        {error.toString()}
      </p>
    )
  }
  if (!productData) {
    return <p>No products found.</p>
  }
  return (
    <div className="container-fluid">
      <h3>Product Details Page</h3>
      <ProductListing product={productData} />
    </div>
  )
}
