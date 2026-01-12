import React from 'react'

import { AlertTriangle } from "lucide-react";


const Error = ({error}) => {
   
    
  return (
    <>
    <div className='w-screen h-screen flex flex-col justify-center items-center'> 
        <div className="w-1/2 h-1/2 flex items-center gap-3 p-4 border-b-8 border-white text-red-700 rounded-md">
      <AlertTriangle className="w-70 h-70" />
      <p className='text-5xl'>OOP's Error Occur</p>
    </div>
         
     <div>{error.message}</div>
     <div> code : {error.code}</div>
    </div>
   
    </>
   
  )
}

export default Error