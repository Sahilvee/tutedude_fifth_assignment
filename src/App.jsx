import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {useFetch} from './component/useFetch'
import Header from './component/header'
import Skeletonload from './component/Skeletonload'
import Error from './component/Error'
function App() {
   let {loading,dataarray,error,refetch}=useFetch("https://fakestoreapi.com/products");
    if(loading)return( Skeletonload());
    if(error)return(<Error error={error}/>);
      console.log(dataarray);

  return (
    <>
             <Header refetch={refetch}></Header>
           <div className='flex flex-wrap gap-x-4 gap-y-10  w-full h-full ' >
            {
              dataarray.map((item ,index)=>{
                return (
                  <div className=' flex  flex-col justify-center align-middle w-[calc(25%-1rem)] h-1/4 text-justify 'key={index}> 
                  <div  className="h-48 flex justify-center items-center bg-gray-100" ><img className='w-full h-full object-contain align-text-bottom mx-auto' src={item.image} alt="" /></div>
                      <div >{item.id}</div>
                       <div >{item.title}</div>
                    <div >{item.price}</div>
                    <div >{item.description}</div>
                    <div >{item.category}</div>
                  </div>
                  

                )
              })
            }
           </div>
            
    </>
  )
}

export default App
