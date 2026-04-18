import React from 'react';
import HeaderImage from '../assets/header.png';
import search from "../assets/search.png";
import { IoReorderThreeOutline } from "react-icons/io5";
import { TiWeatherPartlySunny } from "react-icons/ti";
import hotspot from '../assets/hotspot.png';
import shipping from '../assets/shipping.png';
import ai from "../assets/ai.png"



const Header = () => {
  return (
    <>
   <div className='flex items-center justify-center mx-auto'>
  <img
    src={HeaderImage}
    alt="header img"
    className="w-[800px] h-[300px] relative  mx-auto"
  />
</div>


<div className="text-center">
  <img src={search} alt="" className="mx-auto block mb-10" />
</div>

{/* //catrgories */}

<div className='flex justify-between px-10'>
    {/* icon */}
    <div >
        <IoReorderThreeOutline className="text-2xl text-gray-700" />
        
    </div>
    {/* //category */}
    <div>
        <div className=''>
            <ul className='flex gap-5'>
            <li className='text-red-500 font-bold'>Home</li>
            <li className='font-bold'>Categories</li>
            <li className='font-bold'>IR prime</li>
            <li className='font-bold'>Events</li>
            <li className='font-bold'>Book Store</li>
            <li className='font-bold'>Newsletter</li>
            <li className='font-bold'>Video</li>

            </ul>
           

        </div>
    </div>
    {/* //last  */}
    <div className='flex items-center gap-2'>
        <p className='text-xl text-gray-600'><TiWeatherPartlySunny /> </p>
        <p className='text-sm text-gray-600'>Saturday 18 Apirl 2026</p>

    </div>
</div>

{/* subcategory */}

<ul className='flex justify-center gap-3 py-3'>
    <li className='text-[10px] text-gray-500'>Fashion & LifeStyle</li>
    <li className='text-[10px] text-gray-500'>Beauty & wellnes</li>
    <li className='text-[10px] text-gray-500'>Food & Beverage</li>
    <li className='text-[10px] text-gray-500'>Consumer Durables & IT</li>
    <li className='text-[10px] text-gray-500'>Entertainment</li>
    <li className='text-[10px] text-gray-500'>Home Decor & Furniture</li>
    <li className='text-[10px] text-gray-500'>Speciality Retail</li>
</ul>


{/*  */}

<div className='px-10 ml-4 mr-4'>
    <div className='flex justify-around '>
        <img src={hotspot} className='w-[300px] h-[80px]' alt="" />
        <img src={shipping}  className='w-[300px] h-[80px]' alt="" />
        <img src={ai}  className='w-[300px] h-[80px]' alt="" />
    </div>
</div>


    </>
  )
}

export default Header