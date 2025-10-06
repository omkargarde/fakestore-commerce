import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {Product} from "~/types/product.model";
import {AppConstants} from "~/constants/constants";

export const productSlice = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({baseUrl: AppConstants.BASE_URL}),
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
        putUpdateExistingProduct: builder.mutation<Product, Product>({
            query: (updatedProduct) => ({
                url: `/products/${updatedProduct.id}`,
                method: "PUT",
                body: updatedProduct,
            }),
        }),
        deleteRemoveProduct: builder.mutation<Product, number>({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetProductsByIdQuery,
    usePostAddNewProductMutation,
    usePutUpdateExistingProductMutation,
    useDeleteRemoveProductMutation
} = productSlice;
