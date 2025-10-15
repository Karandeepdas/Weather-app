import { useState } from "react"
import { useNavigate,useLocation} from "react-router-dom";

export default function Timebuttons(){
    const Buttons:string[]=["Today","Tomorrow","This week"]
    const allroutes:string[]=["/","/tomorrow","/next-week"]
    
    const navigation=useNavigate();
    const location=useLocation();
    const currentpath=location.pathname;
    let idx:number=Math.max(allroutes.indexOf(currentpath),0);
    const [active,setActive]=useState<number>(idx);
    return(
     <div className="flex">
    {Buttons.map((ele,idx)=>{
       return (
       <button key={idx} className={`m-1 ${idx===active?"text-white":"text-gray-700"}`} onClick={()=>{
        setActive(idx)
        navigation(allroutes[idx])
        }}>
           {ele}
       </button>
       )})
    }
    </div>
    )
}