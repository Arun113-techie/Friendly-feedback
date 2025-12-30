import React, { useEffect, useState } from 'react'
import Logo from '../../Components/Logo/Logo.jsx';
import Menu from '../../Components/Menu/Menu.jsx';
import "./Result.css"
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Ratings from '../../Components/Ratings/Ratings.jsx';


const Result = () => {
  const [results,setresults] = useState([]);
  const [mobile,setmobile] = useState(true);
  const [showRatings,setshowRatings] = useState(false);
  const {id} = useParams();
  const showMenu = () => {
    setmobile(!mobile)
  }
  const getResults = async() => {
    try{
      const response = await axios.post("http://localhost:3000/api/results",{id});
      if(response.data.success){
        setresults(response.data.results);
        console.log("Success");
      }
      else{
        console.log(error)
      }
    }
    catch(error){
      console.log(error);
    }
  }
  useEffect(()=>{
    getResults();
  },[]);

  return (
    <div>
       <Logo showMenu = {showMenu} />
      <Menu ismobile={mobile} setmobile={setmobile} />
      <div className='result-content'>
          <h1 className='result-heading'>Results</h1>
          <button className='ratings-button' onClick={()=>setshowRatings(true)}>Show Ratings</button>
          {
            results && 
            <div>
              {
                results.map((item,index)=>(
                  <div key={index}>
                    <div className='student-card'>
                      <h1>Student Details</h1>
                      <p>Student Name  : {item.name}</p>
                      <p>Student Email : {item.email}</p>
                    </div>
                    <div>
                      {item.facultySet.map((fac,i)=>(
                        <div key={i} className='faculty-questions'>
                          <div className='faculty-card-results'>
                            <h1>Faculty Details</h1>
                            <p>Faculty Name : {fac.name}</p>
                            <p>Faculty Subject:{fac.subject}</p>
                            <p>Faculty Id:{fac.id}</p>
                          </div>
                          <div className='question-card'>
                            <h1>Questions</h1>
                            {item.question.map((quest,questionIndex)=>(
                              <div key={questionIndex}>
                                <p>{quest +" - "+item.steppoints[i][questionIndex]} points</p>
                                
                              </div>
                            ))}
                          </div>
                          
                       </div> ))}
                    </div>
                  </div>
                ))
              }
            </div>
          }
      </div>
      {showRatings && <Ratings results={results} setshowRatings={setshowRatings} />}
    </div>
  )
}

export default Result
