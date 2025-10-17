import React from 'react'
import './Quote.css'
import microsoft_color_white from '../../assets/microsoft-color-white.svg'
import carol from '../../assets/carol.jpg'

const Quote = () => {
  return (
    <div className='quote'>
        <div className="quote-container">
            <img src={microsoft_color_white} alt="" />
            <h3>“One of the greatest advantages of utilizing freelancers is finding a great variety of talent with different skills and bringing on new talent quickly as our needs change.”</h3>
            <div className="qoute-media">
                <img src={carol} alt="" />
                <div className="quote-media-about">
                    <span>Carol Taylor</span>
                    <span>Director of Content Experience, Microsoft</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Quote