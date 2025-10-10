import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { AppConstants } from "~/constants/constants";
import type { Product } from "~/types/product.model";

export interface Cart {
	id: number;
	userId: number;
	products: Product[];
}

export const cartSlice = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({ baseUrl: AppConstants.BASE_URL }),
	endpoints: (builder) => ({
		getCart: builder.query<string, null>({
			query: () => "/carts",
		}),
		addNewCart: builder.mutation<string, Cart>({
			query: (cart) => ({
				url: "/carts",
				method: "POST",
				body: cart,
			}),
		}),
	}),
});
