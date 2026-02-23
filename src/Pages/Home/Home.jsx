import React, { useState } from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'
import ExploreMenu from '../../Components/ExplorMenu/ExploreMenu'
import Fooddisplay from '../../Components/fooddisplay/Fooddisplay'
import { food_list } from '../../assets/assets'
function Home() {

  let [category, setcategory]= useState("all")
  return (
    <div>
      <Header/>
      <ExploreMenu category={category} setcategory={setcategory}/>
      <Fooddisplay category={category}/>
      <div className="food-display-list">
        {food_list.map((item,index)=>{
          return
        })}
      </div>
    </div>
  )
}

export default Home
