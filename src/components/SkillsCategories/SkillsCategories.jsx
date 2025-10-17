import React from 'react'
import './SkillsCategories.css'
import categories from '../../assets/categories'

const SkillsCategories = () => {
    return (
        <div className='skill-categories'>
            <div className="skill-heading">
                <h1>Hire from anything, from quick to longer jobs</h1>
            </div>
            <div className="skill-container">
                {categories.map((card, index) => {
                    return (
                        <div className="category-card" key={index}>
                            <div className="category-info">
                                <h3>{card.title}</h3>
                                <div className="rating-skills">
                                    <p> <i class="fa-solid fa-star" style={{color:'#14a800'}}></i> {card.rating}</p>
                                    <p>{card.skills}</p>
                                </div>
                            </div>
                            <div className="catergory-img">
                                <img src={card.image} alt="" />
                            </div>
                        </div>
                    );
                })}
                <a href="#" className='view-more'>View more</a>
            </div>
        </div>
    )
}

export default SkillsCategories