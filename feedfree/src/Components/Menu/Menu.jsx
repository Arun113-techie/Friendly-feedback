import React, { useState } from 'react'
import "./Menu.css"
import logo from "/src/assets/logo.png";
import profile from "/src/assets/profile_icon.png"
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faHome, faPen, faSignOut, faUser, faXmark } from '@fortawesome/free-solid-svg-icons';


const Menu = ({ismobile,setmobile}) => {
  const [profileName,setprofileName] = useState(localStorage.getItem("username"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const LogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setmobile(true);
    setprofileName("");
    navigate("/");
    
  }
  return (
    <>
        <div className={ismobile ? "non-container" : "container"}>
            {token ? <span className='username'>{profileName[0].toUpperCase()}</span> : <img src={profile} className='profile' />  }      
            <ul className='menu'>
              <Link to="/" className='link' onClick={()=>setmobile(true)}><li><FontAwesomeIcon icon={faHome} className='icon' />Home</li></Link>
              <Link to="/generate" className='link' onClick={()=>setmobile(true)}><li><FontAwesomeIcon icon={faPen} className='icon' />Generate Question</li></Link>
              <Link to="/response" className='link' onClick={()=>setmobile(true)}><li><FontAwesomeIcon icon={faUser} className='icon' />Response</li></Link>
            </ul>
            <p className='logout-section' onClick={LogOut}>Logout <FontAwesomeIcon icon={faSignOut} className='logout-icon' /> </p>
        </div>
    </>
  )
}

export default Menu
