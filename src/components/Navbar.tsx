import React from "react";
import Searchbar from "./Searchbar";
import Toggle from "./Toggle";
import Timebuttons from "./Timeperiod";
const Navbar:React.FC=()=>{ 
    return (
    <div className="relative  w-screen h-12 flex items-center bg-[rgb(6,12,26)] ">
       <Timebuttons/>
      <Searchbar/>
      <Toggle/>
    </div>
    )
}
export default Navbar;