import React from 'react'
import rocket from '../../assets/rocket.svg'
import './PayOff.css'
const PayOff = () => {
    return (
        <>
            <div className='payoff'>
                <div className="payoff-container">
                    <img src={rocket} alt="" />
                    <div className="payoff-about">
                        <h3>Start connecting with freelance talent today</h3>
                        <button>Get started</button>
                    </div>
                </div>
            </div>

            <div className="opportunities">
                <hr className='border' />
                <div className="tag-button">
                    <span className='opportunities-tag'>Find opportunities for every stage of your freelance career.</span>
                    <button>Apply as an independent pro</button>
                </div>
            </div>
        </>
    )
}

export default PayOff