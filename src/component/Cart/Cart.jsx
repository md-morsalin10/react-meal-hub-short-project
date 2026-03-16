import React from 'react';
import C from './C';

const Cart = ({cart}) => {
    console.log(cart)
    return (
        <div>
            <h3>Your Order List: </h3>
            <p>Total Item: {cart.length}</p>
            {
                cart.map(c=> <C c={c}></C>)
            }
            
        </div>
    );
};

export default Cart;