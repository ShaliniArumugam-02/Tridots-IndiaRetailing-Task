import React from 'react';
import Rahul from '../assets/rahul.png';
import Latest1 from '../assets/latest1.png';
import Latest2 from '../assets/latest2.png';
import wowMomo from '../assets/wowMomo.png';
import KFC from '../assets/KFC.png';
import flower from '../assets/flower.png'

const Latest = () => {
  return (


    <div className='mt-10 flex gap-10 w-11/12 p-8'> 
        {/* left div */}
        <div className=''>
            <img src={Rahul} alt="" />

        <div className='mt-5 flex flex-col gap-5'>
            <img src={wowMomo} alt="" />
            <div className='border-t border-gray-300'></div>
            <img src={KFC} alt="" />
            <div className='border-t border-gray-300'></div>
            <img src={flower} alt="" />
            <div className='border-t border-gray-300'></div>

        </div>
        </div>

      

        {/* latest news*/}
        <div className='py-3  '>
            <h3 className='font-semibold'>Latest News</h3>
            
            <div className='py-2'>
                
                <img src={Latest1} alt="" />
                <p className='text-sm'>Unwrapping the Archies’ reinvention plan</p>
            </div>
            <div>
                <img src={Latest2} className='' alt="" />
                <h5 className='font-semibold'>How AI is enhancing stores,  How AI is <br/>  enhancing stores</h5>
                <div className='border-t border-gray-400 mt-2'></div>
            </div>

            <div className='mt-5'>
                <h4 className='font-semibold'>Croma opens 58 outlets in 6, Croma retails
                    <br/> more than 16,000</h4>
                    <p className='text-gray-500'>These companies created a lot of hype when they listed on the...</p>
                    <div className='border-t border-gray-400 mt-2'></div>
            </div>
           <div className='mt-5'>
                <h4 className='font-semibold'>Select Citywalk opens 4 new stores in 
                    <br/> June</h4>
                    <p className='text-gray-500'>These companies created a lot of hype when they listed on the...</p>
                    <div className='border-t border-gray-400 mt-2'></div>
            </div>

        </div>

    
    </div>
  )
}

export default Latest