import React, { useState } from 'react'
import assets from '../../assets/assets'
import ThemeToggleIcon from './ThemeToggleIcon'
import { motion } from 'motion/react'


const Navbar = ({theme , setTheme}) => {

    const [openSideBar , setOpenSideBar] = useState(false)

  return (

      <motion.div
      initial={{opacity:0 , y:-50}}
      animate={{opacity:1 , y:0}}
      transition={{duration:0.6, ease:'easeOut'}}
       className='pt-6 pl-5 flex justify-between items-center pr-10 bg-white dark:bg-gray-900 dark:text-white pb-5 sticky top-0 z-20'>
        <img className='w-44 sm:w-52' src={theme == 'dark'? assets.logo_dark :assets.logo} alt="img" />
        <div className={`flex gap-5 font-medium ${!openSideBar ? 'max-sm:w-0 max-sm:pl-0' : 'max-sm:w-52 max-sm:pl-10' } max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-[#5044E5] max-sm:text-white max-sm:pt-10 text-gray-700 dark:text-white`}>
            <img onClick={()=>{
                setOpenSideBar(false)
            }} className='sm:hidden w-5 absolute right-4 top-4' src={assets.close_icon} />
            <a onClick={()=>{
                setOpenSideBar(false)
            }} className='sm:hover:border-b-2 text-[20px]' href="#">Home</a>
            <a  onClick={()=>{
                setOpenSideBar(false)
            }}  className='sm:hover:border-b-2 text-[20px]' href="#service">Services</a>
            <a  onClick={()=>{
                setOpenSideBar(false)
            }}  className='sm:hover:border-b-2 text-[20px]' href="#our-work">Our Work</a>
            <a  onClick={()=>{
                setOpenSideBar(false)
            }}  className='sm:hover:border-b-2 text-[20px]' href="#contact-us">Contact Us</a>
        </div>
        
        <div className='flex items-center gap-4 sm:gap-4'>
            <ThemeToggleIcon theme={theme} setTheme ={setTheme}/>

            <img onClick={()=>{
                setOpenSideBar(true)
            }} src={theme == 'dark' ? assets.menu_icon_dark : assets.menu_icon} className={` w-10 sm:hidden  ${openSideBar ? 'hidden':""}`}/>

            <a className='bg-[#5044E5] px-6 py-2 text-white items-center  rounded-full flex gap-2 font-medium max-sm:hidden ' href="#contect-us">Connect <img className='mt-1' src={assets.arrow_icon} width={14} /></a>
        </div>
      </motion.div>
    
  )
}

export default Navbar
