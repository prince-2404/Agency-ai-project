import React from 'react'
import Title from './Title'
import assets from '../../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const ContectUs = () => {


  const onSubmit = async(event) =>{
    event.preventDefault();
    const formData = new FormData(event.target);
    console.log(formData);
    
    formData.append("access_key", "431b960e-34f3-437b-a6ae-8f24184aed23");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    console.log(data);
    
    if (data.success) {
      toast.success('Thank you for your submission!')
      event.target.reset();
    }else{
      toast.error(data.message)
    }
    } catch (error) {
       toast.error(error.message)
    }

  
  }
  return (
    <motion.div
      initial='hidden'
      whileInView='visible'
      transition={{staggerChildren:0.2}}
      viewport={{once:true}}
       id='contact-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 pt-32 text-gray-700 dark:text-white dark:bg-black pb-10'>
        <Title title='Reach out to us' desc='From strategy to excution, we craft digital solutions that move your business forward.'/>

        <motion.form
        initial={{opacity:0,y:30}}
       whileInView={{opacity:1,y:0}}
       transition={{duration:0.5 , delay:0.4}}
       viewport={{once:true}}
        onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full pt-10'>
          <div>
            <p className='mb-2 text-sm font-medium'>Your name</p>
            <div className='flex pl-3 rounded-lg border border-gray-400 dark:border-gray-600'>
              <img src={assets.person_icon} />
              <input type="text" name='name' placeholder='Enter your name' className='w-full p-3 text-sm outline-none dark:bg-black overflow-hidden' required/>
            </div>
            

          </div>
           <div>
            <p className='mb-2 text-sm font-medium'>Email id</p>
            <div className='flex pl-3 rounded-lg border border-gray-400 dark:border-gray-600'>
              <img src={assets.email_icon} />
              <input type="email" name='email' placeholder='Enter your email' className='w-full p-3 text-sm outline-none dark:bg-black overflow-hidden' required />
            </div>
            

          </div>
          <div className='sm:col-span-2'>
            <p className='mb-2 text-sm font-medium'>Message</p>
            <textarea name='message' rows={8} placeholder='Enter your message' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-400 dark:border-gray-600 dark:bg-black' required/>
          </div>
          <button type='submit' className='w-max flex gap-2 bg-[#5044E5] text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all font-semibold'>
            Submit <img src={assets.arrow_icon} className='w-4' />
          </button>
        </motion.form>
      
    </motion.div>
  )
}

export default ContectUs
