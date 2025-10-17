import React from 'react'
import './TrustReview.css'
import microsoft from '../../assets/microsoft.svg'
import airbnb from '../../assets/airbnb.svg'
import ge from '../../assets/ge.svg'
import automatic from '../../assets/automatic.svg'
import bissell from '../../assets/bissell.svg'
import coty from '../../assets/coty.svg'

const TrustReview = () => {
  return (
    <>
    <div className='trust'>
        <div className="left-trust">
            <p>Trusted by</p>
        </div>
        <div className="right-trust">
            <img src={microsoft} alt="" />
            <img src={airbnb} alt="" />
            <img src={ge} alt="" />
            <img src={automatic} alt="" />
            <img src={bissell} alt="" />
            <img src={coty} alt="" />
        </div>
    </div>

    <div className="reviews">
        <p>Clients rate talent</p>
        <div className="star">
            <i class="fa-solid fa-star" style={{color:'#df7606'}}></i>
            <i class="fa-solid fa-star" style={{color:'#df7606'}}></i>
            <i class="fa-solid fa-star" style={{color:'#df7606'}}></i>
            <i class="fa-solid fa-star" style={{color:'#df7606'}}></i>
            <i class="fa-solid fa-star-half-stroke" style={{color:'#df7606'}}></i>
        </div>
        <p>4.5/5</p>
        <p className='review-stats'>based on 2.9M+ reviews</p>
    </div>
    </>
  )
}

export default TrustReview