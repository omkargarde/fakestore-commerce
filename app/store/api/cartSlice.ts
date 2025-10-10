import type { Product } from '~/types/product.model'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query'
import { AppConstants } from '~/constants/constants'

export interface Cart {
  id: number
  userId: number
  products: Product[]
}

export const cartSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: AppConstants.BASE_URL }),
  endpoints: builder => ({
    getCart: builder.query<string, null>({
      query: () => '/carts',
    }),
    getCartById: builder.query<string, number>({
      query: id => `/carts/${id}`,
    }),
    addNewCart: builder.mutation<string, Cart>({
      query: cart => ({
        url: '/carts',
        method: 'POST',
        body: cart,
      }),
    }),
    UpdateExistingCart: builder.mutation<string, Cart>({
      query: cart => ({
        url: `/carts/${cart.id}`,
        method: 'PUT',
        body: cart,
      }),
    }),
    deleteCart: builder.mutation<string, number>({
      query: id => ({
        url: `/carts/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
})
