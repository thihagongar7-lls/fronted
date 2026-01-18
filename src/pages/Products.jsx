import React, { useEffect, useState } from 'react'
import ProductModal from './ProductModal';


const Products = () => {
    const [products,setProducts] = useState([]);
    const [isOpen,setIsOpen] = useState(false);
    const [currentproduct, setCurrentProduct] = useState([]);

    useEffect( () => {
    fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setProducts(data))
  .catch((err) => console.error("API Error :",err))
    },[])

    const Detail = (id) =>{
      localStorage.setItem('detailid',id);
      Navigate('/detail');
    }

  return (
 <>
        <h2 className='text-center text-4xl font-sans'>Shop</h2>

        <div className='px-4 grid grid-cols-4'>
            {products.map((product,index)=>(
             <div className="max-w-xs bg-white shadow-lg rounded-lg overflow-hidden p-2 m-2" key={index}>
             <img className="w-full h-[250px] object-contain" src={product.image} />
       
             <div className="p-4">
               <p className="text-xs text-blue-700 uppercase">{product.category}</p>
      
               <h2 className="mt-2 text-lg font-semibold text-gray-800 cursor-pointer" 
               onClick={()=>Detail(product.id)}>{product.title}</h2>
    
                <div className='grid grid-cols-2'>
                  <div className="flex items-center mt-4">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_,i) =>(
                        <svg
                            key={i}
                            className={`w-5 h-5 ${i < product['rating']['rate'] ? 'text-yellow-500': 'text-gray-500'}`}
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                        
                        {/* {product.rating.rate}   */}
                      </div>
                    </div>{/* grid1 */}
                  <div>
                    <p className='text-pretty text-xl pt-3'>${product.price}</p>
                  </div>{/* grid2 */}
                  </div>{/* grid */}

                  <div className='mt-2 grid justify-items-center'>
                    <button className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                    onClick={() =>{setIsOpen(true);setCurrentProduct(product)}}>Add To Cart</button>
                  </div>
             </div>
           </div>
            ))}
    </div>

    <div id="popup-modal" tabindex="-1" class={`${isOpen ? '' : 'hidden'} overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full`}>
        <ProductModal product={currentproduct} close={()=>setIsOpen(false)}/>
    </div>

    </>
  )
}

export default Products