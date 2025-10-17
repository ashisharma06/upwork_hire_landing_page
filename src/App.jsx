import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import TrustReview from './components/TrustReview/TrustReview'
import SkillsCategories from './components/SkillsCategories/SkillsCategories'
import ProfileCards from './components/ProfileCards/ProfileCards'
import Hires from './components/Hires/Hires'
import Quote from './components/Quote/Quote'
import PayOff from './components/PayOff/PayOff'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <TrustReview/>
      <SkillsCategories/>
      <ProfileCards/>
      <Hires/>
      <Quote/>
      <PayOff/>
      <Footer/>
    </div>
  )
}

export default App