import { Disclosure } from "@headlessui/react"
import MobileMenu from "./MobileMenu"
import { Link, useLocation } from "react-router-dom"
import MobileMenuPanel from "./MobileMenu.Panel"

const Navbar = () => {
    const { pathname } = useLocation()
  return (
    <Disclosure as="nav" className="bg-gray-800 relative h-[10vh]">
      <div className="max-w-[1170px] mx-auto px-4 h-[100%]">
        
        <div className="flex  items-center justify-between h-[100%]">
          
          {/* logo */}
          <div className="text-white font-bold">Logo</div>

          {/* desktop nav */}
          <div className="hidden sm:flex gap-4 text-white">
            <Link className={pathname === "/" ? "text-yellow-400" : "hover:text-yellow-400 transition duration-500"} to="/">Home</Link>
            <Link className={pathname === "/about" ? "text-yellow-400" : "hover:text-yellow-400 transition duration-500"} to="/about">About</Link>
            <Link className={pathname === "/products" ? "text-yellow-400" : "hover:text-yellow-400 transition duration-500"} to="/products">Products</Link>
            <Link className={pathname === "/contact" ? "text-yellow-400" : "hover:text-yellow-400 transition duration-500"} to="/contact">Contact</Link>
          </div>

          {/* mobile button */}
          <div className="sm:hidden">
            <MobileMenu />
          </div>

        </div>

        {/* MOBILE MENU BURADA OLMALIDIR */}
        <MobileMenuPanel />

      </div>
    </Disclosure>
  )
}

export default Navbar