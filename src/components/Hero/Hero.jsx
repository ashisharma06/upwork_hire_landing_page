import React from 'react'
import './Hero.css'
import heroDesk from '../../assets/hero-desktop.webp'
const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
            <h1>Hire 3x faster. 12+ milliontop-rated freelancers</h1>
            <p><i class="fa-regular fa-star"></i>Job postings. Post jobs to 12+ million freelancers. Receive proposals & bids in minutes. See reviews, work history, and more.</p>
            <p><i class="fa-solid fa-list-check"></i>Managing contracts. Automate time tracking & invoicing. Track project progress. Review work, make payments & create reports.</p>
            <p><i class="fa-solid fa-shield-halved"></i>Free access. Post jobs, view proposals, and get pricing for free - no credit card required. Only pay when you make a hire.</p>
            <button>Get started</button>
        </div>
        <div className="hero-right">
            <img src={heroDesk} alt="" />
        </div>
    </div>
  )
}

export default Hero