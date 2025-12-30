import React, { useState } from 'react'
import "./Login.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";

const Login = ({settoken}) => {
  const [Loginmode,setLoginmode] = useState(true);
  const [email,setemail] = useState("");
  const [username,setusername] = useState("");
  const [password,setpassword] = useState("");
  const navigate = useNavigate();
  

  const register = async()=>{
    try{
      const data = {email,username,password};
      const response = await axios.post("http://localhost:3000/api/register",data);
      if(response.data.success){
        const token = response.data.token;
        localStorage.setItem("token",token);
        settoken(localStorage.getItem("token"));
        localStorage.setItem("username",username);
        navigate("/");
      }
    }
    catch(error){
      navigate("/login");
      console.log(error)
    }
  }

  const login = async()=>{
    try{
      const data = {username,password};
      const response = await axios.post("http://localhost:3000/api/login",data);
      if(response.data.success){
        const token = response.data.token;
        localStorage.setItem("token",token);
        settoken(localStorage.getItem("token"));
        localStorage.setItem("username",username);
        navigate("/");
      }
    }
    catch(error){
      navigate("/login");
      console.log(error);
    }
  }

  return (
    <div className='login-section'>
      <Link to="/" className='link'><FontAwesomeIcon icon={faArrowLeft} className='back-icon'  /></Link>
      <div className='login-container'>
        {Loginmode ? <h1 className='heading'>Sign up</h1> : <h1 className='heading'>Sign in</h1>  }
        
        {Loginmode && <div className='input-section'>
          <label htmlFor="email" >Enter your email</label>
          <input type='text' id='email' onChange={(e)=>setemail(e.target.value)} />
        </div>}

        <div className='input-section'>
          <label htmlFor="username">Enter your username</label>
          <input type='text' id='username' onChange={(e)=>setusername(e.target.value)} />
        </div>
        <div className='input-section'>
          <label htmlFor="password">Enter Password</label>
          <input type='password' id='password' onChange={(e)=>setpassword(e.target.value)} />
        </div>
        <div>
          {Loginmode ?<button className='user-button' onClick={register} >Sign up</button> : 
          <button className='user-button' onClick={login} >Sign in</button>}
          {Loginmode ? <p className='question'>Already have an account? <span onClick={()=> setLoginmode(!Loginmode)} >click here</span></p>:
           <p className='question'>Don't have an account? <span onClick={()=> setLoginmode(!Loginmode)}>click here</span></p>
          }
        </div>
      </div>
    </div>
  )
}

export default Login
