import React, { use, useState } from 'react'
import "./Home.css"
import Menu from '../../Components/Menu/Menu.jsx'
import {useNavigate} from "react-router-dom"
import Logo from '../../Components/Logo/Logo.jsx'

const Home = () => {
  const [mobile,setmobile] = useState(true);
  const showMenu = () => {
    setmobile(!mobile)
  }
  const navigate = useNavigate();
  return (
    <div className='home-page'>
      <Logo showMenu = {showMenu} />
      <Menu ismobile={mobile} setmobile={setmobile} />
      <div className='home-page-content'>
        <h1 className='main'>Feed your feedback in <span>feedfree</span></h1>
        <p className='description'>This is the platform where you can submit your feedbacks</p>
        <div className='button-container'>
          <button className='btn' onClick={()=>navigate("/login")} >Get Started</button>
          <button className='btn' onClick={()=>navigate("/login")} >Sign in</button>
        </div>
        
      </div>
    </div>
  )
}

export default Home
