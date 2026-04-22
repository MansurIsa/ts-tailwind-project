import type { Country } from "../../redux/types/products"
import ProductMainChild from "./ProductMainChild"


type Props={
    countryList: Country[]
}


const ProductMainParent = ({countryList}:Props) => {
  return (
    <div className="max-w-[1170px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5  p-4 ">
        {
            countryList?.map((data,i)=>{
                return <ProductMainChild data={data} key={i}/>
            })
        }
    </div>
  )
}

export default ProductMainParent