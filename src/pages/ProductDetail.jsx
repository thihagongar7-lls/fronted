import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AddtoCart } from './function';

const ProductDetail = () => {
    const [product,setProducts] = useState({});
    const [quantity,setQuantity] = useState(1);
    const increaseQuantity = () => setQuantity(quantity + 1);
    const decreaseQuantity = () => setQuantity(quantity > 1 ? quantity - 1 : 1);
    
    useEffect(()=>{
        const detailID = localStorage.getItem('detailid');

        fetch(`https://fakestoreapi.com/products/${detailID}`)
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch((err) => console.error("API Error :", err))
    },[])
    return (
        <div class="max-w-6xl mx-auto p-4">

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div class="bg-gray-100 p-4 rounded-lg">
                    <img src={product.image} alt="Product Image" class="w-full h-[600px] rounded-lg object-contain" />
                </div>

                <div class="flex flex-col justify-between">
                    <div>

                        <h1 class="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>


                        <p class="text-2xl text-blue-600 font-semibold mb-4">$ {product.price}</p>

                        <div className="flex items-center space-x-4 mt-4">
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

                        <div className='mt-2'>
                            <button className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                            onClick={()=>{AddtoCart(product,quantity);Close();}}>Add To Cart</button>
                        </div>

                        <h2 class="text-2xl font-bold text-gray-800 mb-4">Product Details</h2>
                        <p class="text-gray-600 leading-relaxed">
                            {product.description}
                        </p>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetail