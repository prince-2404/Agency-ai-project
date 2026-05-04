import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'
import Navbar from './Component/Navbar/Navbar'
import HeroSection from './Component/Hero/HeroSection'
import CompanyLog from './Component/Hero/CompanyLog'
import Services from './Component/Hero/Services'
import OurWork from './Component/Hero/OurWork'
import Team from './Component/Hero/Team'
import ContectUs from './Component/Hero/ContectUs'
import Footer from './Component/Hero/Footer'
import { Toaster } from 'react-hot-toast'

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme'):'light')
   

  return (
   <div>
    <Toaster/>
    <Navbar theme={theme} setTheme={setTheme}/>
    <HeroSection/>
    <CompanyLog/>
    <Services/>
    <OurWork/>
    <Team/>
    <ContectUs/>
    <Footer theme={theme}/>
   
   </div>
  )
}

export default App
