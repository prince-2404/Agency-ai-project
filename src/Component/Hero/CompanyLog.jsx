import React from 'react'
import { company_logos } from '../../assets/assets'
import { motion } from 'motion/react'

const CompanyLog = () => {
  return (
    
      <motion.div
      initial={{opacity:0,y:30}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.5 ,}}
      viewport={{once:true}}
       className='flex flex-col  px-4 sm:px-12 lg:px-24 gap-10 text-gray-700 dark:text-white items-center justify-center dark:bg-black pb-12'>
        <motion.h3
        initial={{opacity:0,y:20}}
      whileInView={{opacity:1,y:0}}
      transition={{duration:0.5}}
      viewport={{once:true}}
       className='font-bold'>Trusted by Leading Companies</motion.h3>
        <motion.div
        initial="hidden"
      whileInView="visible"
      transition={{staggerChildren:0.1}}
      viewport={{once:true}}
        className='flex items-center justify-center flex-wrap gap-10 m-4'>
            {company_logos.map((logo , idx)=>(
                <motion.img 
                variants={{
                  hidden:{opacity:0 , y:10},
                  visible:{opacity:1, y:0}
                }}
                transition={{duration:0.4}}
                className='max-h-8 sm:max-h-6 dark:drop-shadow-xl' key={idx} src={logo}  />

            ))}
        </motion.div>
      </motion.div>
   
  )
}

export default CompanyLog
