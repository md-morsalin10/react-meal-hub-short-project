import React from 'react';
import img from '../../assets/download.jpeg'

const NavbarSection = () => {
    return (
        <div>
            <nav className='nav-container'>
                <div className='nav-right'>
                    <img src={img} alt="" />
                    <p>Meal Hub</p>
                </div>
                <div className='nav-left'>
                    <p>Home</p>
                    <p>Profile</p>
                    <p>Login</p>
                    <p>About</p>
                    
                </div>
            </nav>
        </div>
    );
};

export default NavbarSection;