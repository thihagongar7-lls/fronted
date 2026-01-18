import React, { useEffect, useState } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import ProductModal from './ProductModal';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [electronics, setElectronics] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [currentproduct, setCurrentProduct] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then(response => response.json())
      .then(data => setCategories(data))
      .catch((err) => console.error("API Error :", err))

    fetch('https://fakestoreapi.com/products/category/electronics')
      .then(response => response.json())
      .then(data => setElectronics(data))
      .catch((err) => console.error("API Error :", err))
  },[])

  return (
    <div>
      <Swiper
        // install Swiper modules
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        loop={true}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
      >
        <SwiperSlide>
          <img style={{ width: '100%', height: '500px', objectFit: 'cover', objectPosition: 'center' }} src="background.jpg" alt="Can't Upload!" />
        </SwiperSlide>
        <SwiperSlide>
          <img style={{ width: '100%', height: '500px', objectFit: 'cover', objectPosition: 'center' }} src="background.jpg" alt="Can't Upload!" />
        </SwiperSlide>
        <SwiperSlide>
          <img style={{ width: '100%', height: '500px', objectFit: 'cover', objectPosition: 'center' }} src="background.jpg" alt="Can't Upload!" />
        </SwiperSlide>
        <SwiperSlide>
          <img style={{ width: '100%', height: '500px', objectFit: 'cover', objectPosition: 'center' }} src="background.jpg" alt="Can't Upload!" />
        </SwiperSlide>
        <SwiperSlide>
          <img style={{ width: '100%', height: '500px', objectFit: 'cover', objectPosition: 'center' }} src="background.jpg" alt="Can't Upload!" />
        </SwiperSlide>
      </Swiper>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4'>
        {categories.map((category) => (
          <div className='bg-sky-500 text-white text-center font-semibold rounded-lg p-6'><span>{category}</span></div>
        ))}
      </div>

      <h2 className='text-center text-4xl font-semibold text-blue-800'>Electronics</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {electronics.map((product, index) => (
          <div className="max-w-xs bg-white shadow-lg rounded-lg overflow-hidden p-2 m-2" key={index}>
            <img className="w-full h-[250px] object-contain" src={product.image} />

            <div className="p-4">
              <p className="text-xs text-blue-700 uppercase">{product.category}</p>

              <h2 className="mt-2 text-lg font-semibold text-gray-800 cursor-pointer"
              >{product.title}</h2>

              <div className='grid grid-cols-2'>
                <div className="flex items-center mt-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < product['rating']['rate'] ? 'text-yellow-500' : 'text-gray-500'}`}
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
                  onClick={() => {setIsOpen(true); setCurrentProduct(product)}}>Add To Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div id="popup-modal" tabindex="-1" class={`${isOpen ? '' : 'hidden'} overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full`}>
        <ProductModal product={currentproduct} close={() => setIsOpen(false)} />
      </div>

    </div>
  )
}

export default Home