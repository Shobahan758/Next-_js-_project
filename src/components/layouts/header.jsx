import Link from "next/link"
import React from "react"

function Header() {

  return (

    <div>
      <header className=" nav-menu bg-black backdrop-blur-md">
        <nav className="flex mx-auto justify-between px-30 py-6">
          <div className="logo"> <h3 className="text-blue-300 font-bold text-xl">NovaCRM</h3> </div>
          <div className="flex">
            <ul className="flex gap-8">
              <li><Link href={"/>"}>Home</Link></li>
              <li><Link href={"/pricing"}>Price</Link></li>
              <li><Link href={"/faq"}>Faq</Link></li>
            </ul>

          </div>

          <div className="button flex gap-5">
            <a href={"/login"} className="bg-blue-600 text-white px-3 py-2 rounded" >Login</a>
            <a href={"/signup"} className="bg-blue-600 text-white px-3 py-2 rounded" >Sign Up</a>
          </div>
        </nav>
      </header>
    </div>

  )


}

export default Header