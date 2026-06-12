import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import Prenavbar from './components/Prenavbar'
import Login from './pages/Login'
import Component1 from './components/Component1'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Prenavbar />
      {/* <Component1 /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/product/:productID' element={<Product />} />
         <Route path='/login' element={<Login />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App