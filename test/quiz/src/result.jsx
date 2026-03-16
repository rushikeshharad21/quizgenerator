import React from 'react'

const result = ({currentscore}) => {
    function  reload(){
        location.reload()
    }
  return (
    <div className="flex gap-4 flex-col justify-center items-center ">
        <h1 className="text-white">your score is:{currentscore}</h1>
        <button className="h-12 w-40" onClick={reload}>restart</button>
      
    </div>
  )
}

export default result
