import React from 'react'
import './ProfileCards.css'
import profiles from '../../assets/profiles.js'
const ProfileCards = () => {
  return (
    <div className='profile-cards'>
      <div className="profile-card-heading">
        <h2>Work with anyone. Anywhere</h2>
      </div>
      <div className="profile-container">
        {profiles.map((profile,index) => {
          return(
            <div className="cards" key={index}>
              <p className='rate'>{profile.rate}</p>
              <img src={profile.image} alt="" />
              <h3>{profile.name}</h3>
              <p className='title'>{profile.title}</p>
              <p className='rating'> <i class="fa-solid fa-star" style={{color:'#14a800'}}></i> {profile.rating} {profile.jobs}</p>
              <div className="skills-container">
                {profile.skills.map((skill,index) => {
                  return(
                    <span key={index} className='skill-tag'>{skill}</span>
                  )
                })}
              </div>
              <button className='see-more-btn'>See more</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ProfileCards