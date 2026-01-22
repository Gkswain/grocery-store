import React from 'react'
import {assets} from '../assets/assets'
import {NavLink} from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiBag1 } from "react-icons/ci";
// import { IoArrowUpCircleOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <>
      {/* <button className='arrow-up'><IoArrowUpCircleOutline /></button> */}
      <section className='first flex-center'>
        <p>Free delivery & 35% discount for next 2 days. Hurry Up!</p>
      </section>
      <section>
        <div className="second grid">
            <NavLink to='/'><img src={assets.logo} alt="logo" className='logo' /></NavLink>
            <div className='nav-search'>
                <input type="text" placeholder='Search product' />
                <CiSearch className='icon-size' />
            </div>
            <div className='nav-icons'>
                <NavLink><CiUser className='icon-size' /></NavLink>
                <div className='cart-icon'>
                    <NavLink><CiBag1 className='icon-size' /></NavLink>
                    <small className='cart-text'>1</small>
                </div>
                <div className='cart-icon'>
                     <NavLink><CiHeart className='icon-size' /></NavLink>
                    <small className='cart-text'>0</small>
                </div>
            </div>
        </div>
      </section>
      <nav>
        <div className="grid">
            <ul className='nav-menu flex-center'>
                <li><NavLink to='/'>HOME</NavLink></li>
                <li><NavLink to='/products'>PRODUCTS</NavLink></li>
                <li><NavLink to='/about'>ABOUT US</NavLink></li>
                <li><NavLink to='/'>BLOGS</NavLink></li>
                <li><NavLink to='/contact'>CONTACT</NavLink></li>
            </ul>
        </div>
      </nav>
    </>
  )
}

export default Navbar


