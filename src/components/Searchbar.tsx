// import React from "react";
import{ useState } from "react";
import { FaSearchLocation } from "react-icons/fa";
import { useWeather } from "../WeatherContext";
export default function Searchbar(){
   const [str,setstr]=useState<string>("");
   const {setCity,SetLoadingA,SetLoadingB}=useWeather();
   return (
    <div className="flex ml-4">
          <input className=" rounded-l-2xl w-40 p-1 text-white shadow-xl/30 bg-gray-700" placeholder="seach city name" onChange={(e)=>setstr(e.target.value)}/>
          <button className=" bg-black pl-2 pr-2 rounded-r-2xl drop-shadow-white/50" onClick={()=>{
            setCity(str) 
            SetLoadingA(true)
            SetLoadingB(true)
          }}><FaSearchLocation className="text-white"/></button>
    </div>
   )
}