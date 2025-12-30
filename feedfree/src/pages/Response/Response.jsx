import React from 'react'
import "./Response.css"
import { useState } from 'react';
import Logo from '../../Components/Logo/Logo.jsx';
import Menu from '../../Components/Menu/Menu.jsx';
import axios from "axios";
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Response = ({token}) => {
  const [mobile,setmobile] = useState(true);
  const [questions,setquestions] = useState([]);
  const navigate = useNavigate();
  const showMenu = () => {
    setmobile(!mobile)
  }
  const fetchQuestion = async() => {
    try{
      const response = await axios.get("http://localhost:3000/api/fetch",{headers:{token}});
    if(response.data.success){
      setquestions(response.data.questions);
          
  }}
    catch(error){
      console.log(error);
    }
  }
  useEffect(()=>{
    fetchQuestion();
  },[]);

  const deleteQuestion = async(id) => {
    try{
      const response = await axios.post("http://localhost:3000/api/delete",{id});
      if(response.data.success){
        console.log("Success");
        setquestions(questions.filter((item)=>item._id!=id));
      }
      else{
        console.log("error");
      }
    }
    catch(error){
      console.log(error);
    }
  }
  return (
    <div className='response-page'>
      <Logo showMenu = {showMenu} />
      <Menu ismobile={mobile} setmobile={setmobile} />
      <div className='response-page-content'>
        <h1 className='response-heading'>Your Questions</h1>
        {questions.length ===0  ? <p>No questions</p> :
          <div className='question-list'>
            {questions.map((question,index)=>(
              
                <div  className='question-card'  key={index}>
                <h1>Question</h1>
                <p>No.of.Faculties: {question.facultyList.length}</p>
                <p>No.of.questions: {question.questions.length}</p>
                <div className='btn-set'>
                  <button className='btn' onClick={()=>deleteQuestion(question._id)}>Delete</button>
                  <button className='btn' onClick={()=>navigate(`/result/${question._id}`)}>View Response</button>
                  <button className='btn' onClick={()=>navigate(`/answer/${question._id}`)}>Copy Link</button>
                </div>
                
              </div>
              
              
            ))}
          </div>
        }

      </div>
    </div>
  )
}

export default Response
