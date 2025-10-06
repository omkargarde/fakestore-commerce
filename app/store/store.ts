import {configureStore} from "@reduxjs/toolkit";
import {productSlice} from "./api/productSlice";

export const store = configureStore({
    reducer: {
        [productSlice.reducerPath]: productSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productSlice.middleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;