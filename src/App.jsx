import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import SingleProduct from './components/SingleProduct'
import Cart from './pages/Cart'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
    <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} /> 
        <Route path='/products/:productname' element={<SingleProduct />} /> 
        <Route path='/cart' element={<Cart />} /> 
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    <Footer />
    </>
  )
}

export default App
