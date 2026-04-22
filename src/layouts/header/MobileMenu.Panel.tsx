import { DisclosurePanel } from "@headlessui/react"
import { Link, useLocation } from "react-router-dom"

const MobileMenuPanel = () => {
  const { pathname } = useLocation()

  const linkClass = (path: string) =>
    `block rounded-md px-3 py-2 text-base font-medium transition ${
      pathname === path
        ? "bg-gray-900 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`

  return (
    <DisclosurePanel className="sm:hidden px-2 pb-3 pt-2 space-y-1 bg-gray-800 absolute left-0 top-16 w-full z-50">
      <Link to="/" className={linkClass("/")}>Home</Link>
      <Link to="/about" className={linkClass("/about")}>About</Link>
      <Link to="/products" className={linkClass("/products")}>Products</Link>
      <Link to="/contact" className={linkClass("/contact")}>Contact</Link>
    </DisclosurePanel>
  )
}

export default MobileMenuPanel