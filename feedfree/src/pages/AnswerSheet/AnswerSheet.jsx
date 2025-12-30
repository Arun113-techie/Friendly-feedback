import React, { useEffect, useState } from 'react'
import "./AnswerSheet.css"
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Logo from '../../Components/Logo/Logo.jsx';
import Menu from '../../Components/Menu/Menu.jsx';

const AnswerSheet = () => {
  const {id} = useParams();
  const [sheet,setsheet] = useState({});
  const [facultyindex,setfacultyindex] = useState(0);
  const [name,setname] = useState("");
  const [email,setemail] = useState("");
  const [mobile,setmobile] = useState(true);
  const length = sheet.questions?.length;
  const facultySet = sheet?.facultyList;
  const [container,setcontainer] = useState(new Array(length,length).fill({}));
  const added = container.map((obj)=>Object.values(obj).reduce((a,b)=>a+(Number(b) || 0),0));
  
  
  const navigate = useNavigate();
  
  const showMenu = () => {
    setmobile(!mobile)
  }

  const singleQuestion = async() => {
    
    try{
      const response = await axios.post("http://localhost:3000/api/single",{id});
      if(response.data.success){
        setsheet(response.data.singleQuestion);
      }
    }
    catch(error){
      console.log(error);
    }
  }
  

const answerHandler = (e, questionIndex) => {
  setcontainer((prev)=> (prev.map((item,index)=>(index===facultyindex ? {...item,[questionIndex]:parseInt(e.target.value)} : item))));
  
};

const sendResponse = async(facultySet)=> {
    
    try{
      const response = await axios.post("http://localhost:3000/api/response",{id,container,added,name,email,facultySet});
      if(response.data.success){
        console.log("success");
        navigate("/");
        console.log(facultySet);
      }
      else{
        console.log("error");
      }
    }
    catch(error){
      console.log(error);
    }
}

const increment = () => {
  if(facultyindex != sheet.questions?.length-1){
    setfacultyindex(facultyindex+1);
  }
}

const decrement = () => {
  if(facultyindex != 0 ){
    setfacultyindex(facultyindex-1);
  }
}


  useEffect(()=>{
    singleQuestion();
  },[]);

  return (
    <>
      <Logo showMenu = {showMenu} />
      <Menu ismobile={mobile} setmobile={setmobile} />
      <div className='answer-sheet'>
      
      <h1 style={{color:"white",fontSize:"2.0rem",textAlign:"center"}}>Leave your answers here</h1>
      <div className='input-section'>
        <label>Enter your name</label>
        <input  type='text' onChange={(e)=>setname(e.target.value)} className='input-section'  />
      </div>
      <div className='input-section'>
        <label >Enter your Email</label>
        <input  type='text' onChange={(e)=>setemail(e.target.value)} className='input-section'  />
      </div>

      
      <div>
        <h1 style={{color:"white",fontSize:"2.0rem",textAlign:"center"}}>Faculty Details</h1>
          <div style={{display:"flex",justifyContent:"start",marginLeft:"50px"}}>
            { sheet.facultyList &&
          <div className='id-card'  key={sheet.facultyList[facultyindex].id}>
            <img src={"http://localhost:3000/images/"+sheet.facultyList[facultyindex].image} style={{height:"200px",width:"150px"}} />
            <div>
              <p>Faculty name : {sheet.facultyList[facultyindex].name}</p>
              <p>Faculty ID : {sheet.facultyList[facultyindex].id}</p>
              <p>Faculty Subject : {sheet.facultyList[facultyindex].subject}</p>
            </div>
            <div className='next-previous-icon'>
              <FontAwesomeIcon icon={faArrowLeft} style={{color:"black",backgroundColor:"white",borderRadius:"20px",padding:"20px"}} 
              onClick={decrement}
              /> 
              <FontAwesomeIcon icon={faArrowRight} style={{color:"black",backgroundColor:"white",borderRadius:"20px",padding:"20px"}}  
             onClick={increment} />
            </div>
          </div>
          }
        
          </div>
          <div className='evaluation-section'>
            <h1 style={{color:"white",fontSize:"2.0rem",textAlign:"center"}} >Questions</h1>
            <div>
              { sheet.questions && sheet.questions.map((item,i)=>(
                <div className='quest' key={i}>
                    <h3>Enter Question {i+1}</h3>
                    <p>{item}</p>
                    <div className='options'>
                      <input type='radio' name={`question${i}`} value={5} checked={container[facultyindex][i]===5} onChange={(event)=>answerHandler(event,i)} /> <span>Excellent</span> 
                      <input type='radio' name={`question${i}`} value={4} checked={container[facultyindex][i]===4}  onChange={(event)=>answerHandler(event,i)} /> <span>Good</span> 
                      <input type='radio' name={`question${i}`} value={3} checked={container[facultyindex][i]===3} onChange={(event)=>answerHandler(event,i)} /> <span>Average</span> 
                      <input type='radio' name={`question${i}`} value={2} checked={container[facultyindex][i]===2} onChange={(event)=>answerHandler(event,i)}/> <span>Poor</span> 
                      <input type='radio' name={`question${i}`} value={0} checked={container[facultyindex][i]===0} onChange={(event)=>answerHandler(event,i)} /> <span>Bad</span>                    

                    </div>
              </div>
              ))}
            </div>
              <button onClick={()=>sendResponse(facultySet)} className='answer-submit-button'>submit</button>
          </div>
          
          
      </div>
    </div>
    </>
    
  )
}

export default AnswerSheet
