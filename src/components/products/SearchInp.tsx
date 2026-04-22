import { useState } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../../redux/store'
import { getSearchCountry } from '../../actions/productsActions'

const SearchInp = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const dispatch = useDispatch<AppDispatch>()

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value)
        dispatch(getSearchCountry(e.target.value))
    }
  return (
    <form className='max-w-[500px] mx-auto m-5 px-10'>
        <input value={searchTerm} onChange={handleSearch} type="text" placeholder="Search..." className="bg-white font-bold   text-black placeholder:text-gray-500 border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-2xl w-[100%] p-4" />
    </form>
  )
}

export default SearchInp