import React from 'react'
import "./Ratings.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faXmark } from '@fortawesome/free-solid-svg-icons';

const Ratings = ({results,setshowRatings}) => {
    const faculties = results[0]?.facultySet;
    const responses =results && results?.map((result)=>{
        const responses = result.response;
        return responses;
    })
    function prepareRating(){
        var array_sum = 0;
        var new_Array = [];
        for (var i=0;i<responses?.length;i++){
            for(var j=0;j<responses[i]?.length;j++){
              array_sum=array_sum+responses[j][i];

            }
            new_Array.push(array_sum);
            array_sum=0;
        }
        return new_Array;
    }
    const rating = prepareRating();
    const percentage = rating?.map((item)=>{
      const max_points = results[0]?.question?.length * 5 * results?.length;
      const points = Math.round((item/max_points) *100);
      return points;
    })

    return (
    <div className='ratings'>
      <h1 style={{textAlign:"center"}}>Ratings</h1>
      <FontAwesomeIcon icon={faXmark} className='close-rating' onClick={()=>setshowRatings(false)} />
      <div className='rating-set'>
        {faculties?.map((item,index)=>(
        <div key={item.id}>
            <p>{item.name}</p>
            <div className='progress-bar-set'>
              <div className='progress-bar' style={{"--value": percentage[index]}}></div>
              <span>{percentage[index]}%</span>
            </div>
        </div>
      ))}</div>
      
    </div>
  )
}

export default Ratings
