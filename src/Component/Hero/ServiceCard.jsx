import React, { useState } from 'react'
import { motion } from 'motion/react'

const ServiceCard = ({service,index}) => {
    const [position , setPosition] = useState({x:0 ,y:0})
  return (
    <motion.div
      initial={{opacity:0,y:30}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.5 , delay:index *0.2}}
      viewport={{once:true}}
       className='relative overflow-hidden maxw-lg m-2 sm:m-4 rounded-xl  border border-gray-200 dark:border-gray-700  '>
        <div className='pointer-events-none blur-2xl rounded-full  mix-blend-lighten opacity-70 'style={{top: position.y -150 , left: position.x -150}} />
            <div className='flex items-center gap-10 p-8 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative'>
                <div className='bg-gray-100 dark:bg-gray-700 rounded-full'>
                    <img src={service.icon} className='max-w-24 bg-white dark:bg-gray-900 rounded-full m-2' />
                </div>
                <div className='flex-1'>
                    <h3 className='font-bold'>{service.title}</h3>
                    <p className='text-sm mt-2'>{service.description}</p>
                </div>

            </div>
        
      
    </motion.div>
  )
}

export default ServiceCard
