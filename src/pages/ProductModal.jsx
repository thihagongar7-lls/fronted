import React, { useState } from 'react'
import { AddtoCart } from './function';

const ProductModal = (props) => {
    const {close,product} = props;
    const [quantity,setQuantity] = useState(1);
    const increaseQuantity = () => setQuantity(quantity + 1);
    const decreaseQuantity = () => setQuantity(quantity > 1 ? quantity - 1 : 1);
    const Close = () => {
        close();
        setQuantity(1)
    }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50">
      <div className="relative p-4 w-full max-w-lg bg-white rounded-lg shadow-lg">
        <button 
          type="button" 
          className="absolute top-3 right-3 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 flex justify-center items-center"
        onClick={Close}>
          <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1l6 6m0 0l6 6M7 7L1 13M7 7l6-6" />
          </svg>
        </button>

        <div className="w-full h-[250px] flex items-center justify-center">
          <img className="w-full h-full object-contain" src={product.image} />
        </div>

        <div className="p-4 md:p-5 text-center">
          <h3 className="mb-5 text-lg font-semibold text-gray-700">{product.title}</h3>

          <div className="flex items-center justify-center space-x-4 mt-4">
            <button 
              className="px-3 py-1 text-lg font-bold text-gray-700 bg-gray-200 rounded hover:bg-gray-300"
            onClick={decreaseQuantity}>
              -
            </button>
            <span className="text-lg font-semibold text-gray-700">{quantity}</span>
            <button  
              className="px-3 py-1 text-lg font-bold text-gray-700 bg-gray-200 rounded hover:bg-gray-300"
            onClick={increaseQuantity}>
              +
            </button>
          </div>

          <div className='mt-2 grid justify-items-center'>
                <button className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                onClick={()=>{AddtoCart(product,quantity);Close();}}>Add To Cart</button>
              </div>

        </div>
      </div>
    </div>
  )
}

export default ProductModal