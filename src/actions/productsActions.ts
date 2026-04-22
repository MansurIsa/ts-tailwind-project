import axios from "axios";
import { baseUrl } from "../mainApi";
import { getCountryListFunc, setLoading } from "../redux/slices/productsSlices";
import type { AppDispatch } from "../redux/store";
import type { Country } from "../redux/types/products";


export const getCountryList = () => async (dispatch:AppDispatch) => {
  dispatch(setLoading(true));
  return await axios.get<Country[]>(`${baseUrl}all?fields=name,flags`)
    .then((resp) => {
      console.log(resp.data);
      dispatch(getCountryListFunc(resp.data));
    })
    .catch((err) => {
      console.log(err);
    }).finally(() => {
      dispatch(setLoading(false));
    });;
};


export const getSearchCountry = (name: string) => async (dispatch:AppDispatch) => {
  dispatch(setLoading(true));
  return await axios.get<Country[]>(`${baseUrl}name/${name}`)
    .then((resp) => {
      console.log(resp.data);
      dispatch(getCountryListFunc(resp.data));
    })
    .catch((err) => {
      console.log(err);
    }).finally(() => {
      dispatch(setLoading(false));
    });;
};