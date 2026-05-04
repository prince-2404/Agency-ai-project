import React, { useEffect } from 'react'
import assets from '../../assets/assets'

const ThemeToggleIcon = ({theme,setTheme}) => {

 useEffect(()=>{
    if (theme == 'dark') {
      document.documentElement.classList.add('dark')
      
    }else{
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme',theme )

  },[theme])
  return (
    <>
      <button >
        {theme =='dark'? (
          <img className='border size-9 border-gray-900 dark:border-white p-1.5 rounded-full' onClick={()=>{
            setTheme('light')
             }} src={assets.sun_icon}/>
        ) :(
          <img className='border-2 size-9 border-gray-900 dark:border-white p-1.5 rounded-full' onClick={()=>{
            setTheme('dark')}} src={assets.moon_icon} />
        )}

      </button>
    </>
  )
}

export default ThemeToggleIcon
