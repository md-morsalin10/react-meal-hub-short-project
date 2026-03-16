import React from 'react';

const C = ({c}) => {
    // console.log(c)
    return (
        <div className='c-cart'>
            <img src={c.strMealThumb} alt="" />
            <p>Name: {c.strMeal}</p>
            <p> price: $20.30</p>
        </div>
    );
};

export default C;