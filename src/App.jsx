import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Logo from './assets/Logo.svg'
import Blue from './assets/Blue Shape.svg'
import Checkmark from './assets/Checkmark.svg'
import Help from './assets/Help Avatar.svg'
import Hero from './assets/Hero Image (Model).png'
import Pink from './assets/Pink Shape.svg'
import Purple from './assets/Purple Shape.svg'

function App() {


  return (
    <div className="min-h-screen px-4 py-2 bg-amber-50 flex flex-col gap-16 md:px-6 md:py-4 lg:px-16">
      <div className='flex items-center justify-between '>
        <div className='flex gap-5'>
          <img src={Logo} alt="" className='h-10'/>
          <button className='px-3 py-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-xl text-white'>Hosterr is hirirng!</button>
        </div>
        <div className='hidden lg:block lg:flex lg:gap-8 lg:items-center'>
          <p>Plans</p>
          <p>Find Domain</p>
          <p>Why Hosterr</p>
        </div>
        <div className='hidden lg:block lg:flex lg:items-center lg:gap-8'> 
          <p>Sign In</p>
           <button className='lg:px-3 lg:py-3 bg-blue-500 text-white font-bold lg:rounded'>Join Waitlist</button>
        </div>
         <p className='text-3xl lg:hidden'>☰</p>
      </div>
    <div className='md:flex lg:mt-15 '>
      <div className='flex mt-15 flex justify-center items-center pl-10 md:flex-1 md:order-2 '>
        <img src={Blue} alt="" className='h-64 -rotate-45 md:h-80'/>
        <img src={Pink} alt="" className='absolute h-64 -rotate-[30deg] md:h-80'/>
        <img src={Purple} alt="" className='absolute h-64 -rotate-[15deg] md:h-80'/>
        <img src={Hero} alt="" className='absolute h-64 md:h-80'/>
        
      </div>
      <div className='space-y-4 md:flex-1 md:order-1'>
        <h1 className='text-5xl font-bold leading-tight'>Host your website in less than 5 minutes.</h1>
        <p>With Hoster get your website up and running in no less than 5 minutes with the most competitive pricing packages availablle online.</p>
        <form action="" className='flex flex-col gap-5 lg:flex-row'>
          <input type="text" placeholder='Enter e-mail address' className='px-6 placeholder:text-xl  bg-white placeholder:text-gray-400 lg:px-20 py-1' />
          <button className='px-6 py-4 bg-blue-500 text-white font-bold lg:rounded-lg'>Join Waitlist</button>
         
        </form>
        <div className='flex gap-4 items-center'>
          <img src={Checkmark} alt="" />
          <p className='text-xl'>No span, ever. unscribe anytime.</p>
        </div>
      </div>

</div>
        <footer className='md:flex md:justify-between md:items-center'>
          <div className='gap-5 flex text-lg'>
            <p>Facebook</p>
            <p>Instagram</p>
            <p>Twitter</p>
          </div>
          <div className='mt-5 flex gap-12 md:mr-7'>
            <img src={Help} alt="" />
           <div className=' '>
            <p>Have any questions?</p>
            <p className='font-bold'>Talk to a specialist</p>
           </div>
          </div>
        </footer>
    </div>
  )
}

export default App
