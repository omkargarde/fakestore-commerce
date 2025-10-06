import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { AppConstants } from "~/constants/constants";

export const cartSlice = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({ baseUrl: AppConstants.BASE_URL }),
	endpoints: (builder) => ({
		getCart: builder.query({
			query: () => "/carts",
		}),
	}),
});
