import Currenttime from "./Card/Currentcard"
import Todayhighlight from "./Card/Todayhighlight"
import Othercities from "./Card/Othercities"
import Timewisestatus from "./Card/Dayingterval"
import {useState,useEffect} from "react"
import Loadbox from "./Loading"
import { useWeather } from "../WeatherContext"
type obj={
    Humidity:number,
    Air_index:number,
    Pressure:number,
    visibility:number,
    Temperature:number,
    icon:string,
    date:string
}
type Hours={
    temp:number,
    icon:string,
    datetime:string,
    [key:string]:any
}

const otherdata=[
    {
    city:"New york",
    temperature:25,
    status:"cloudy"
    },
    {
    city:"Tokyo",
    temperature:30,
    status:"Rainy"
    },
    {
    city:"London",
    temperature:38,
    status:"sunny"
    },
    {
    city:"Beijing",
    temperature:31,
    status:"Tornado"
    }
]

export default function Presentday(){
    const {todaydata,loadingA}=useWeather();
    const [presentdayStatus,setPresentdayStatus]=useState<obj>({
    Humidity:20,
    Air_index:12.5,
    Pressure:102.8,
    visibility:8,
    Temperature:37,
    icon:"sunny",
    date:"08-08-2025"})
    const [forecast,setForcast]=useState<Hours[]>([]);
    const [city,setCity]=useState("Mumbai");
   useEffect(()=>{
    const data=todaydata?.days?.[0];
    setCity(todaydata?.address);
    const Hourdata=data?.hours.filter((_:Hours,idx:number)=>idx%4==0).map(({ temp, icon ,datetime}:Hours)=>({ temp, icon,datetime}));
    console.log(todaydata);
    if(Hourdata){
      setForcast(Hourdata);
    }
     setPresentdayStatus({
        Humidity:data?.humidity,
        Air_index:data?.uvindex,
        Pressure:data?.pressure,
        visibility:data?.visibility,
        Temperature:data?.tempmax,
        icon:data?.icon,
        date:data?.datetime
      })
   },[todaydata])
    return (
      (loadingA?(<Loadbox/>):(
         <div className="w-screen h-[calc(100vh-48px)] bg-[rgb(6,12,26)] grid grid-cols-5 grid-rows-2 gap-6 p-4">
         <Currenttime className="col-span-2 row-span-1 rounded-xl" city={city} temperature={presentdayStatus.Temperature}  day={presentdayStatus.date} icon={presentdayStatus.icon}/>
         <Todayhighlight className="col-span-3 row-span-1" Humidity={presentdayStatus.Humidity} Air_index={presentdayStatus.Air_index} pressure={presentdayStatus.Pressure} visibility={presentdayStatus.Humidity}/>
         <Timewisestatus className='bg-[rgb(18,28,49)] rounded-xl col-span-3 row-span-1' intervals={forecast}/>
         <Othercities className='col-span-2 row-span-1' data={otherdata}/>
         </div>)
       )
      
    )
}