import React from 'react';
import './FoodSingle.css'

const FoodSingle = ({food, handleCartBtn}) => {
    // console.log(handleCartBtn)
    return (
        <div className='card'>
            <img src={food.strMealThumb} alt="" />
            <p>Name: {food.strMeal}</p>
            <p>Price: $20.30</p>
            <button onClick={()=> handleCartBtn(food)} className='btn'>Add Cart</button>
        </div>
    );
};

export default FoodSingle;
