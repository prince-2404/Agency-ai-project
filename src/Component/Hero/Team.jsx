import React from 'react'
import Title from './Title'
import { teamData } from '../../assets/assets'
import { motion } from 'motion/react'

const Team = () => {
  return (
    <motion.div
     initial="hidden"
     whileInView="visible"
     viewport={{once:true}}
       className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 pt-32 text-gray-800 dark:text-white dark:bg-black'>
        <Title title='Meet the team' desc='A passionate team of digital experts dedicated to your brand succes.'/>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
          {teamData.map((team , index)=>(
            <motion.div
                initial={{opacity:0,y:20}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:0.5 ,delayf:index * 0.1}}
                viewport={{once:true}} key={index} className='flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl '>
              <img src={team.image} className='w-12 h-12 rounded-full' />
              <div className='flex-1'>
                <h3 className='font-bold text-sm'>{team.name}</h3>
                <p className='text-xs opacity-60'>{team.title}</p>
              </div>

            </motion.div>
          ))}

        </div>
      
    </motion.div>
  )
}

export default Team
