import React from 'react'
import "./Logo.css"
import logo from "/src/assets/logo.png"

const Logo = ({showMenu}) => {
  return (
    <img src={logo} className='logo' onClick={showMenu} />  
  )
}

export default Logo
