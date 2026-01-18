import React, { useEffect, useState } from 'react'

const Cart = () => {
    const [Products, setProducts] = useState([]);

    useEffect(() => {
        GetProduct();
    },[])

    const GetProduct = () => {
        const ProductIncart = localStorage.getItem('cart');
        if (ProductIncart) {
            setProducts(JSON.parse(ProductIncart))
        }
    }

    const onRemoveItem = (id) => {
        const updateProduct = Products.filter((item) => item.id != id)
        localStorage.setItem('cart',JSON.stringify(updateProduct));
        GetProduct();
        window.dispatchEvent(new Event('storage'))
    }

    const calculatetotal = () => {
        return Products.reduce((total,item) => total + item.quantity * item.price,0)
    }

    const total = calculatetotal();
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold text-center mb-10">Your Cart ({Products.length})</h1>

            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="text-left font-semibold text-gray-700 bg-gray-100">
                        <th className="p-4 border border-gray-300 text-center">Item</th>
                        <th className="p-4 border border-gray-300 text-center">Price</th>
                        <th className="p-4 border border-gray-300 text-center">Quantity</th>
                        <th className="p-4 border border-gray-300 text-center">Subtotal</th>
                        <th className="p-4 border border-gray-300 text-center">Remove</th>
                    </tr>
                </thead>

                <tbody>
                    {Products.map((item,index)=>(
                    <tr key={item.item} className="text-gray-700 border-b">
                        <td className="p-4 flex items-center">
                            <img src={item.image} className="w-16 h-16 object-cover mr-4" />
                            <span className="font-semibold">{item.name}</span>
                        </td>

                        <td className="p-4 text-center">${item.price.toFixed(2)}</td>

                        <td className="p-4 text-center">
                            <div className="flex items-center justify-center space-x-2">
                                <span className="text-lg">{item.quantity}</span>
                            </div>
                        </td>

                        <td className="p-4 text-center">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-center">${(item.price * item.quantity).toFixed(2)}</span>

                            </div>
                        </td>

                        <td className="p-4 text-center">
                            <button
                                className="ml-4 text-red-600 hover:text-red-600"
                            onClick={() => onRemoveItem(item.id)}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                    <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                                </svg>

                            </button>
                        </td>
                    </tr> 
                    ))}
                </tbody>
            </table>

            <div className="flex justify-end mt-6 text-xl font-bold">
                <span>Total:</span>
                <span className="ml-6">$ {total.toFixed(2)}</span>
            </div>

            <div className="flex justify-end mt-8">
                <button className="bg-black text-white px-8 py-3 rounded font-semibold hover:bg-gray-800">
                    Check out
                </button>
            </div>
        </div>
    )
}

export default Cart