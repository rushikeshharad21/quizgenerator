
import './App.css'
import {useState} from "react"
import Timer from "./timer.jsx"
import Question from  "./question.jsx"
import Result from "./result.jsx"
function App(){
const [currentscore,score]=useState(0)
const [isover,over]=useState(true)

  
  return (
    <>
      
      {isover?(<>
      <Timer overer={over}/><Question overer={over} score={score}/></>):
      (<Result currentscore={currentscore}/>)
  }
 

    </>
  )
}

export default App
