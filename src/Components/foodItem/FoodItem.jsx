import React, { useContext, useState } from "react";
import "./FoodItem.css";
import { assets } from "../../assets/assets";
import { Storecontext } from "../../contexts/ContextStore";
function FoodItem ({ id, name, price, description, image }) {
  const { CartItem, addTocart, RemoveCartItem } = useContext(Storecontext);
  return (
    <div className="food-item">
      <div className="food-item-image-container">
        <img className="food-item-img" src={image} alt="" />
        { !CartItem[id] ? (
          <img
            className="add"
            onClick={() => addTocart(id)}
            src={assets.add_icon_white}
            alt=""
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => RemoveCartItem(id)}
              src={assets.remove_icon_red}
              alt=""
            />
            <p>{CartItem[id]}</p>
            <img
              onClick={() => addTocart(id)}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-description">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
}

export default FoodItem;
