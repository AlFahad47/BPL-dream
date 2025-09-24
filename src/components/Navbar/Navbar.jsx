import React from 'react'
import logoImg from '../../assets/logo.png'
import dollarimg from '../../assets/dollar-1.png'
const Navbar = () => {
    return (
        <>
            <div className="navbar bg-base-100 shadow-sm max-w-[1320px] mx-auto">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl ">
                        <img className='w-[60px]' src={logoImg} alt="" />
                    </a>
                </div>
                <div className="flex">
                    <span>600000</span>
                    <span className='mx-1'>Coin</span>
                    <img src={dollarimg} alt="" />
                </div>
            </div>
        </>
    )
}

export default Navbar