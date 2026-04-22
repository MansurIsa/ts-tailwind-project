import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Country } from '../types/products';


type ProductsState={
    countryList: Country[],
    loader: boolean
}

const initialState: ProductsState={
    countryList: [],
    loader: false
}

const ProductsSlice = createSlice({
    name: 'Products',
    initialState,
    reducers: {
        getCountryListFunc: (state,action: PayloadAction<Country[]>)=>{
            state.countryList=action.payload
        },
        setLoading: (state,action: PayloadAction<boolean>)=>{
            state.loader=action.payload
        }
    
    }
});

export const ProductsReducer = ProductsSlice.reducer;
export const {getCountryListFunc,setLoading} = ProductsSlice.actions;