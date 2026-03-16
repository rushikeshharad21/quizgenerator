import React from 'react'
import {useState} from "react"
import Data from "./Data.json"
const question = ({overer,score}) => {
    const [currentindex,index]=useState(0)
    
    function rusha(value){
       if(Data[currentindex].answer===value){
        score(prev=>prev+1)
       }
       
    
         if(currentindex<Data.length-1){ 

         index(prev=>prev+1)
         }else{
            overer(false)
         }
         
         
     
     
       
       
       
        
       
       
    
    
            
        
        
    }
    
  return (
    <div className="flex flex-col gap-3.5 ">
        <p className="text-gray-300 text-4xl">{Data[currentindex].question}</p>
        <div className="flex flex-col gap-3">{
            Data[currentindex].options.map(function(value){
                
                return(<button onClick={()=>rusha(value)} key={value}>{value}</button>)
            })
}
        </div>
      
    </div>
  )
}

export default question
