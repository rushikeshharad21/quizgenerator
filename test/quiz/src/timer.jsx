import React from 'react'
import {useState,useEffect} from "react"
const timer = ({overer} )=> {
    const[currenttime,changetime]=useState(5)
    const[formattime,format]=useState('')
   useEffect(()=>{
   let clearinterval= setInterval(()=>{
        
        changetime((prev)=>{
            if(prev<=0){
                clearInterval(clearinterval)
                return 0;
            }
            else{
               return prev-1
            }
            
        })
        
   },1000)
   },[])
   useEffect(()=>{
    if(currenttime==0){
        overer(false)

    }
   let fm= `${Math.floor(currenttime/60).toString().padStart(2,0)} : ${Math.floor(currenttime%60).toString().padStart(2,0)}`
   format(fm)

   },[currenttime])
  return (
    <div>
        <p className="text-amber-50 text-3xl font-semibold text-shadow-sm text-shadow-amber-50">🕑 Time remaining: {formattime}</p>
      
    </div>
  )
}

export default timer
