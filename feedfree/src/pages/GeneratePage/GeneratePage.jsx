import React from 'react'
import "./GeneratePage.css"
import Menu from '../../Components/Menu/Menu.jsx'
import Logo from '../../Components/Logo/Logo.jsx'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAdd, faUserPlus,faCheck,faDeleteLeft } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import axios from "axios"


const GeneratePage = ({token}) => {
  const [mobile,setmobile] = useState(true);
  const [name,setname] = useState("");
  const [id,setid] = useState(null);
  const [subject,setsubject] = useState("");
  const [image,setimage] = useState(null);
  const [imageList,setimageList] = useState([]);
  const [Faculty,setFaculty] = useState([]);
  const[imagePreview,setimagePreview] = useState([]);
  const [show,setshow] = useState(false);
  const[question,setquestion] = useState("");
  const [questions,setquestions] = useState([]);
  const [showQuestion,setshowQuestion] = useState(false);
  const navigate = useNavigate();
  
  const showMenu = () => {
    setmobile(!mobile)
  }
  
  const FacultyAdd = (e) => {
    e.preventDefault();
    setFaculty((prev)=>[...prev,{
      name:name,
      id:id,
      subject:subject
    }])
    setimageList((prev)=>[...prev,image]);
    setimagePreview((prev)=>[...prev,URL.createObjectURL(image)])
    setname("")
    setid(null);
    setsubject("")
    setimage(null);
    setshow(false)
  }
  const questionAdd = (e) => {
    e.preventDefault();
    setquestions((prev)=>[...prev,question]);
    setquestion("");
    setFaculty(Faculty);
  }
  const deleteQuestion = (questionindex) => {
    setquestions(questions.filter((item,index)=>index != questionindex))
  }

  const sendQuestion = async() => {
    try{
      console.log("running");
      const stringified_faculty = JSON.stringify(Faculty);
      const stringified_question = JSON.stringify(questions);
      const formData = new FormData();
      imageList.forEach((item,index)=>(
        formData.append("image",item)
      ));
      formData.append("questions",stringified_question);
      formData.append("facultyList",stringified_faculty);
      const response = await axios.post("http://localhost:3000/api/question",formData,{headers:{token}})
      if(response.data.success){
       navigate("/response");
       
      }
    }
    catch(error){
      console.log(error);
    }
  }
  return (
     <>
      <Logo showMenu = {showMenu} />
      <Menu ismobile={mobile} setmobile={setmobile} />

      {/* Add button section */}
        <div className='add-icon'>
          <FontAwesomeIcon icon={faAdd} className='add-question-icon' onClick={()=>setshowQuestion(true)} />
          <FontAwesomeIcon icon={faUserPlus} className='add-faculty-icon' onClick={()=>setshow(true)} />
          <FontAwesomeIcon icon={faCheck} className='save-icon' onClick={sendQuestion} />
        </div>
      {/* main content */}
      <div className='generate-page-section'>
        {/* Faculty display section */}
        {Faculty != 0 ? <div className='faculty-list'>
            {Faculty.map((item,index)=>(
              <div key={item.id} className='faculty-card'>
                <img src={imagePreview[index]} className='faculty-image'/>
                <p>Faculty Name : {item.name}</p>
                <p>Faculty Id : {item.id}</p>
                <p>Faculty Subject : {item.subject}</p>
              </div>
            ))}
          </div> : <p className='instruction'>No faculty or questions is added still</p>}
          
          {/* Question display section */}
          
          {questions.length !=0 && <div className='question-set'>
             <h1 className='question-heading'>Questions</h1>
            <div className='questions'>
              {questions.map((question,index)=>(
                <div className='q' key={index}>
                  <p>{`${index+1}. ${question}`}</p>
                  <FontAwesomeIcon icon={faDeleteLeft} className='delete-icon' onClick={()=>deleteQuestion(index)} />
                </div>
                
              ))}
            </div>
          </div>}

          
      </div>
      {/* Add faculty section */}
      {show && 
      
        <div className='add-faculty'>
          <h1 className='add-faculty-heading'>Add Faculty</h1>
          <form className='form' onSubmit={FacultyAdd}>
            <div className='input-section'>
              <label>Enter Faculty Name</label>
              <input onChange={(e)=>setname(e.target.value)} type='text' />
            </div>
            <div className='input-section'>
              <label>Enter Faculty ID</label>
              <input onChange={(e)=>setid(e.target.value)} type='text' />
            </div>
            <div className='input-section'>
              <label>Enter Faculty Subject</label>
              <input onChange={(e)=>setsubject(e.target.value)} type='text' />
            </div>
            <div className='input-image'>
              <label htmlFor='image'>Choose image</label>
              <input type='file' onChange={(e)=>setimage(e.target.files[0])} hidden id='image' />
            </div>
            <div className='faculty-save'>
              <button type='submit'className='faculty-icon'>Add</button>
              <button type='button' className='faculty-icon' onClick={()=>setshow(false)}>Close</button>
            </div>
          </form>

        </div>
    }
      {/* Add question section */}
    { 
      showQuestion && <div className='add-question-section'>
        <h1 className='add-question-heading'>Add Question</h1>
        <form onSubmit={questionAdd}>
          <label className='add-question-label'>Enter Question</label>
          <input type='text' className='question-input' onChange={(e)=>setquestion(e.target.value)} />
          <div className='question-save'>
              <button type='submit'className='question-icon'>Add</button>
              <button type='button' className='question-icon' onClick={()=>setshowQuestion(false)} >Close</button>
          </div>
        </form>
      

      </div>      
    }
    </> 
      
  )
}

export default GeneratePage
