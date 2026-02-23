import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
export const Storecontext = createContext(null);

const StoreContextProvider = (props) => {


const[CartItem, setCarItem]=useState({})

const addTocart=(itemId)=>{
  if(!CartItem[itemId]){
setCarItem((prev)=>({...prev,[itemId]:1}))
  }else{
    setCarItem((prev)=>({...prev,[itemId]:prev[itemId]+1}))
  }
}
const RemoveCartItem=(itemId)=>{
setCarItem((prev)=>({...prev,[itemId]:prev[itemId] - 1}))
}


useEffect(()=>{
  console.log(CartItem)
},[CartItem])

  const contextValue = {
    food_list,
    CartItem,
    setCarItem,
    addTocart,
    RemoveCartItem
   
  };
  return (
    <Storecontext.Provider value={contextValue}>
      {props.children}
    </Storecontext.Provider>
  );
};
export default StoreContextProvider;
