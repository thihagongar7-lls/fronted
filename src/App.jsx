import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Products from './pages/Products'
import Header from './pages/Header'
import Footer from './pages/Footer'
import Cart from './pages/Cart'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'

function App() {
  return (
    <>
    <Header />
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/shop' element={<Products />}></Route>
        <Route path='/cart' element={<Cart />}></Route>
        <Route path='/detail' element={<ProductDetail />}></Route>
      </Routes>
    </BrowserRouter>
    <Footer />
    </>
  )
}

export default App
