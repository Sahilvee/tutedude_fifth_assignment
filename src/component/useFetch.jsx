import React, { useCallback } from "react";
import { useState,useEffect } from 'react'
import axios from 'axios'


export function useFetch(url){
  

 const [loading,setloading]= useState(true);
 const [dataarray,setdataarray]= useState([]);
 const [error,seterror]= useState(null);
  
 const fetchdata= useCallback(()=>{

    setloading(true);
    seterror(null);


   axios.get(url)
   .then((res)=>{
   setloading(false);
    setdataarray(res.data);
    console.log(res)
   }).catch((err)=>{console.log(err);seterror(err);setloading(false)})

 
 },[url])
  
 useEffect( ()=>{
  fetchdata();
 },[fetchdata])
 
  return ({loading,dataarray,error,refetch:fetchdata});
}

