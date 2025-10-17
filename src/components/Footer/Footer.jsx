import React from 'react'
import './Footer.css'

const Footer = () => {
    return (
        <div className='footer'>
            <div className="footer-container">
                <div className="top-footer-columns">
                    <div className="footer-clients">
                        <ul>
                            <li><a href="#">For Clients</a></li>
                            <li><a href="#">How to Hire</a></li>
                            <li><a href="#">Talent Marketplace</a></li>
                            <li><a href="#">Project Catalog</a></li>
                            <li><a href="#">Hire an Agency</a></li>
                            <li><a href="#">Enterprises</a></li>
                            <li><a href="#">Any Hire</a></li>
                            <li><a href="#">Contract-to-hire</a></li>
                            <li><a href="#">Direct Contracts</a></li>
                            <li><a href="#">Hire Worldwide</a></li>
                            <li><a href="#">Hire in the USA</a></li>
                        </ul>
                    </div>
                    <div className="footer-talents">
                        <ul>
                            <li><a href="#">For Talent</a></li>
                            <li><a href="#">How to Find Work</a></li>
                            <li><a href="#">Direct Contracts</a></li>
                            <li><a href="#">Find Freelance Jobs Worldwide</a></li>
                            <li><a href="#">Find Freelance Jobs in the USA</a></li>
                            <li><a href="#">Win work with ads</a></li>
                            <li><a href="#">Exclusive resources with Freelancer Plus</a></li>
                        </ul>
                    </div>
                    <div className="footer-resources">
                        <ul>
                            <li><a href="#">Resources</a></li>
                            <li><a href="#">Help & Support</a></li>
                            <li><a href="#">Success Stories</a></li>
                            <li><a href="#">Upwork Reviews</a></li>
                            <li><a href="#">Resources</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Affiliate Program</a></li>
                            <li><a href="#">Free Business tools</a></li>
                        </ul>
                    </div>
                    <div className="footer-company">
                        <ul>
                            <li><a href="#">Company</a></li>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Leadership</a></li>
                            <li><a href="#">Investor Relations</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Our Impact</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Partners</a></li>
                            <li><a href="#">Trust, Safety & Security</a></li>
                            <li><a href="#">Modern Slavery Statement</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-social">
                    <div className="footer-left-social">
                        <span>Follow us</span>
                        <div className="social-icons">
                            <i class="fa-brands fa-facebook" style={{ color: '#fff', cursor: 'pointer' }}></i>
                            <i class="fa-brands fa-linkedin" style={{ color: '#fff', cursor: 'pointer' }}></i>
                            <i class="fa-brands fa-x-twitter" style={{ color: '#fff', cursor: 'pointer' }}></i>
                            <i class="fa-brands fa-youtube" style={{ color: '#fff', cursor: 'pointer' }}></i>
                            <i class="fa-brands fa-instagram" style={{ color: '#fff', cursor: 'pointer' }}></i>
                        </div>
                    </div>
                    <div className="footer-right-social">
                        <span>Mobile app</span>
                        <div className="os-icons">
                            <i class="fa-brands fa-apple" style={{ color: '#fff', cursor: 'pointer' }}></i>
                            <i class="fa-brands fa-android" style={{ color: '#fff', cursor: 'pointer' }}></i>
                        </div>
                    </div>
                </div>
                <hr className='footer-social-border' />

                <div className="footer-bottom">
                    <div className="footer-left-bottom">
                        <span>&copy; 2015-2025 Upwork Gobal LLC</span>
                    </div>
                    <div className="footer-right-bottom">
                        <ul>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">CA Notice at Collection</a></li>
                            <li><a href="#">Your Privacy Choices</a></li>
                            <li><a href="#">Accessibility</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer