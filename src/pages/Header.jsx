import React, { useEffect, useState } from 'react'

const Header = () => {
    const [number,setNumber] = useState(0);

    const CartCount = () => {
       const cart = JSON.parse(localStorage.getItem('cart')) 
       if(cart){
        setNumber(cart.length)
       }
    } 

    useEffect(() => {
        CartCount();

        window.addEventListener('storage',CartCount);

        return () => {window.removeEventListener('storage',CartCount)}
    },[])
    return (
        <header className="bg-white shadow-md sticky top-0 z-20">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex text-gray-800">
                    <img src={'/logo.png'} width="50" /><h3 className="pl-3 pt-2 text-2xl font-semibold tracking-wide ">Store</h3>
                </div>

                <nav className="hidden md:flex space-x-6">
                    <a href="/" className="text-gray-600 hover:text-blue-500">Home</a>
                    <a href="/shop" className="text-gray-600 hover:text-blue-500">Shop</a>
                    <a href="/contact" className="text-gray-600 hover:text-blue-500">Contact</a>
                    <a href="/cart" className="relative text-gray-600 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                        </svg>
                        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-1.5">
                            {number}
                        </span>
                    </a>

                </nav>

            </div>
        </header>
    )
}

export default Header