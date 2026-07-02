import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'

import { Route, Routes } from 'react-router-dom';
import Cart from './Pages/Cart/Cart';
import PlaceOder from './Pages/PlaceOlder/PlaceOder';
import Footer from './Components/Foooter/Footer';
// import PlaceOrder from './Pages/PlaceOrder/PlaceOrder';


function App() {
  return (
      <>
    <div className='app'>
      <Navbar/>

      <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/cart' element={<Cart/>}/>
<Route path='/coder' element={<PlaceOder/>}/>

      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
