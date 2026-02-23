import React, { useState } from 'react'
import './nav.css'
import { assets } from '../../assets/assets';
function Navbar() {
  let [menu, setmenu] =useState("")

  return (
    <div className='navbar'>
      <img src={assets.logo} alt="" className="logo" />
      <ul className='navbar-menu'>
        <li onClick={()=>setmenu("Home")} className={menu==="Home"?"active": ""}>Home</li>
        <li onClick={()=>setmenu("menu")} className={menu==="menu"? "active":""}>Menu</li>
        <li onClick={()=>setmenu("mobile-app")} className={menu==="mobile-app"? "active":""}>Mobile-app</li>
        <li onClick={()=>setmenu("contact us")} className={menu==="contact us"? "active":""}>Contact us</li>
      </ul>
      <div className="navbar-Right">
        <img src={assets.search_icon} alt="" />
        <div className="search-icon">
          <img src={assets.basket_icon} alt="" />
          <div className="dot"></div>
        </div>
        <button>Sign in</button>
        </div>  
    </div>
  )
}

export default Navbar
