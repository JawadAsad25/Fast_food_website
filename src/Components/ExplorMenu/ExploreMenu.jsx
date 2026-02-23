import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

function ExploreMenu({category,setcategory}) {
  return (
    <div className='Explor-menu' id='Explore-menu'>
 <h1>Explore our menu</h1>
 <p className='Explore-menu-text'>Chose form a diverse menu featuring delectable arry of dishes.our mission is to satisfy your cravings and elavet your dinig experience, one delicious meal at a time</p>
 
<div className="explore-menu-list">
    {menu_list.map((item,index)=>{
        return(
            <div onClick={()=>setcategory(prev=>prev===item.menu_name?"all":item.menu_name)} key={index} className="explore-menu-item">
                <img className={category===item.menu_name?"active":''} src={item.menu_image} alt="" />
                <p>{item.menu_name}</p>
            </div>
        )
    })}
</div>
<hr />
    </div>
  )
}

export default ExploreMenu
