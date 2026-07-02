import React, { useContext } from 'react'
import './Fooddisplay.css'
import { food_list } from './../../assets/assets';
import { Storecontext } from '../../contexts/ContextStore';
import FoodItem from '../foodItem/FoodItem';
function Fooddisplay({category}) {

    const{food_list}= useContext(Storecontext)
  return (
    <div className='food-display' id='food-dsiply'>
        <h2>top dishes near you</h2>
      <div className="food-display-item">
        {food_list.map((item,index)=>{
          if (category === "All" || category === item.category){
            return<FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />}
        })}
      </div>
    </div>
  )
}

export default Fooddisplay




// import React, { useContext } from 'react'
// import './Fooddisplay.css'
// import { Storecontext } from '../../contexts/ContextStore';
// import FoodItem from '../foodItem/FoodItem';

// function Fooddisplay({ category }) {
//     const { food_list } = useContext(Storecontext)

//     return (
//         <div className='food-display' id='food-display'>
//             <h2>Top Dishes Near You</h2>
//             <div className="food-display-list">
//                 {food_list && food_list.map((item, index) => {
//                     if (category === "All" || category === item.category) {
//                         return (
//                             <FoodItem
//                                 key={item._id}
//                                 id={item._id}
//                                 name={item.name}
//                                 description={item.description}
//                                 price={item.price}
//                                 image={item.image}
//                             />
//                         )
//                     }
//                 })}
//             </div>
//         </div>
//     )
// }
// console.log(food_list)
// export default Fooddisplay




// import React, { useContext } from 'react'
// import './Fooddisplay.css'
// // import { Storecontext } from '../../contexts/ContextStore';
// import { Storecontext } from '../../contexts/ContextStore';
// import FoodItem from '../foodItem/FoodItem';

// function Fooddisplay({ category }) {
//     const { food_list } = useContext(Storecontext)

//     console.log(food_list) // check karo console mein

//     return (
//         <div className='food-display' id='food-display'>
//             <h2>Top Dishes Near You</h2>
//             <div className="food-display-item">
//                 {food_list && food_list.map((item) => {
//                     if (category === "All" || category === item.category) {
//                         return (
//                             <FoodItem
//                                 key={item._id} 
//                                 id={item._id}
//                                 name={item.name}
//                                 description={item.description}
//                                 price={item.price}
//                                 image={item.image}
//                             />
//                         )
//                     }
//                 })}
//             </div>
//         </div>
//     )
// }
// export default Fooddisplay