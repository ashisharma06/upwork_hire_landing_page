import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'



const Navbar = () => {

  const [Shadow,setShadow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY > 50){
        setShadow(true);
      }else{
        setShadow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return() => {
      window.removeEventListener('scroll',handleScroll);
    }
  },[]);
  return (
    <div className={`navbar ${Shadow ? "navbar-shadow" : ""}`}>
        <div className="navbar-left">
            <img src={logo} alt="" />
        </div>
        <div className="navbar-right">
            <button>Log In</button>
            <button>Get started</button>
        </div>

    </div>
  )
}

export default Navbar