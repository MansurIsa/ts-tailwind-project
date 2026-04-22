import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getCountryList } from "../../actions/productsActions"
import type { AppDispatch, RootState } from "../../redux/store"
import ProductMainParent from "./ProductMainParent"
import SearchInp from "./SearchInp"

const ProductsMain = () => {

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getCountryList())
  }, [dispatch])

  const { countryList, loader } = useSelector((state: RootState) => state.products)
  console.log(countryList);

  return (
    <section>
      <SearchInp />
        {loader ? (
      <div className="flex justify-center items-center py-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  ">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    ) : (
      <ProductMainParent countryList={countryList} />
    )}
    </section>
  )
}

export default ProductsMain