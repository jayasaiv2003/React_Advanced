import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "./CounterSlice";
import persistReducer from "redux-persist/es/persistReducer";

const persistConfig= {
    key:'redux-persist',
    storage
}

const persistedCounterSlice=persistReducer

export const store= configureStore({
    reducer: {
        counter:persistedCounterSlice
    },
    middleware: (getDefaultMiddleware) =>
         getDefaultMiddleware({
            serializableCheck:{
                ignoredActions: [PERSIST],
            },
         }),

});
export const persistedStore=persistedStore(Store)