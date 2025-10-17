import React from 'react'
import './Hires.css'
import hires from '../../assets/hires.js'
const Hires = () => {
    return (
        <div className='hire'>
            <div className="hire-heading">
                <h2>How to hire on Upwork</h2>
            </div>
            <div className="hire-container">
                {hires.map((hire, index) => {
                    return (
                        <div className="hires" key={index}>
                            <img src={hire.img} alt="" />
                            <span>{hire.title}</span>
                            <p>{hire.description}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Hires