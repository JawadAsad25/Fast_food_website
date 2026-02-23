import React, { useContext } from 'react'
import './Fooddisplay.css'
import { food_list } from './../../assets/assets';
import { Storecontext } from '../../contexts/ContextStore';
import FoodItem from '../foodItem/FoodItem';
function Fooddisplay() {

    const{food_list}= useContext(Storecontext)
  return (
    <div className='food-display' id='food-dsiply'>
        <h2>top dishes near you</h2>
      <div className="food-display-item">
        {food_list.map((item,index)=>{
            return<FoodItem key={item._id} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
        })}
      </div>
    </div>
  )
}

export default Fooddisplay
