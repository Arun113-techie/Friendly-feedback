import React, { useState } from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from './pages/Home/Home.jsx';
import GeneratePage from './pages/GeneratePage/GeneratePage.jsx';
import Login from './pages/Login/Login.jsx';
import Response from './pages/Response/Response.jsx';
import AnswerSheet from './pages/AnswerSheet/AnswerSheet.jsx';
import Result from './pages/Result/Result.jsx';


const App = () => {
  const [token,settoken] = useState(localStorage.getItem("token"));
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login settoken = {settoken} />}/>
          <Route path='/generate' element={<GeneratePage token = {token}  />}/>
          <Route path='/response' element={<Response token = {token} />} />
          <Route  path='/answer/:id' element={<AnswerSheet token={token} />} />
          <Route path = "/result/:id" element={<Result/>} token={token} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
