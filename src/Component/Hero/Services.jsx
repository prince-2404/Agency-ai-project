import React from 'react'
import assets from '../../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from 'motion/react'

const Services = () => {

  const servicesData =[
    {
      title :'Advertising',
      description :'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon :assets.ads_icon
    },
    {
      title :'Connect marketing',
      description :'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon :assets.marketing_icon
    },
    {
      title :'Content writing',
      description :'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon :assets.content_icon
    },
    {
      title :'Social media',
      description :'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon :assets.social_icon
    },
  ]
  return (
    <motion.div
    initial="hidden"
      whileInView="visible"
      transition={{staggerChildren:0.2}}
      viewport={{once:true}}
      id='service'
       className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 pt-32 text-gray-700 dark:text-white dark:bg-black'>
        {/* <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden' /> */}
        <Title title='How can we help?' desc='From strategy to excution, we craft digital solutions that move your business forward.'/>

       <div className='flex flex-col md:grid grid-cols-2'>
         {servicesData.map((service , index)=>
         ( <ServiceCard key={index} service={service} index={index}/>)
        )}
      
       </div>
    </motion.div>
  )
}

export default Services
