import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: string;
	image: string;
}

export const productSlice = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({ baseUrl: "https://fakestoreapi.com" }),
	endpoints: (builder) => ({
		getProducts: builder.query<Product[], void>({
			query: () => "/products",
		}),
		getProductsById: builder.query<Product, number>({
			query: (id) => `/products/${id}`,
		}),
		postAddNewProduct: builder.mutation<Product, Product>({
			query: (newProduct) => ({
				url: "/products",
				method: "POST",
				body: newProduct,
			}),
		}),
	}),
});

export const {
	useGetProductsQuery,
	useGetProductsByIdQuery,
	usePostAddNewProductMutation,
} = productSlice;
