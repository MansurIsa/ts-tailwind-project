import { configureStore } from "@reduxjs/toolkit";
import { HomeReducer } from "./slices/homeSlices";
import { AboutReducer } from "./slices/aboutSlices";
import { ContactReducer } from "./slices/contactSlices";
import { ProductsReducer } from "./slices/productsSlices";

export const store = configureStore({
  reducer: {
    home: HomeReducer,
    about: AboutReducer,
    contact: ContactReducer,
    products: ProductsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;