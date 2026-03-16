import React, { use, useState } from 'react';
import FoodSingle from '../FoodSingle/FoodSingle';
import Cart from '../Cart/Cart';
import { ToastContainer, toast } from 'react-toastify';

const FoodSection = ({ foodPromise }) => {
    const foodData = use(foodPromise)
    const foods = foodData.meals

    const [cart, setCart] = useState([])
    const handleCartBtn = (food) =>{
        setCart([...cart, food])
    }

    const handleOrder =()=>{
        setCart([]);
        toast.success("Order Completed!");
    }


    return (
        <div className='food-container'>
            <div className='food-section'>
                {
                    foods.map(food => <FoodSingle
                        handleCartBtn={handleCartBtn}
                        food={food}></FoodSingle>)
                }
            </div>
            <div className='cart-section'>
                <Cart cart={cart}></Cart>

                <button onClick={handleOrder} className='btn'>Submit Order</button>
            </div>
            <ToastContainer />
        </div>
    );
};

export default FoodSection;