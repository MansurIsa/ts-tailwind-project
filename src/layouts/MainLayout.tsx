import type { ReactNode } from "react"
import Footer from "./footer/Footer"
import Header from "./header/Header"

type Props={
    children: ReactNode
}

const MainLayout = ({children}: Props) => {
  return (
    <div>
        <Header/>
        <main>{children}</main>
        <Footer/>
    </div>
  )
}

export default MainLayout