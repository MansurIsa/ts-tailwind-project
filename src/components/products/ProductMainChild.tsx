import { Link } from "react-router-dom"
import type { Country } from "../../redux/types/products"

type Props={
    data: Country
}

const ProductMainChild = ({data}:Props) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img className="h-[150px] w-[100%] rounded-t-lg cursor-pointer hover:scale-105 transition duration-500" src={data?.flags?.png} alt="" />
        <h3 className="text-center text-gray2 font-bold mt-5">{data?.name?.common}</h3>
        <Link className="text-green-600 font-medium text-center block mt-3" to={''}>test</Link>
    </div>
  )
}

export default ProductMainChild