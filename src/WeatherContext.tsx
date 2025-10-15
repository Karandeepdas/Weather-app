import { useContext,createContext,useState,useEffect} from "react";
import type { ReactNode } from "react";
import axios from "axios";

interface WeatherContextType {
  todaydata: TodayData|null;
  weekdata: Week[]|null;
  setCity:  React.Dispatch<React.SetStateAction<string>>;
  cityname:string,
  err: string;
  loadingA:boolean,
  loadingB:boolean,
  SetLoadingA:React.Dispatch<React.SetStateAction<boolean>>;
  SetLoadingB:React.Dispatch<React.SetStateAction<boolean>>;
}
const WeatherContext=createContext<WeatherContextType |null>(null);
type Prop={
    children:ReactNode
}
type Hours = {
  datetime: string;
  temp: number;
  icon: string;
  [key: string]: any;
};
type Week={
   datetime:string,
   precipprob:number,
   temp:number,
   icon:string,
   pressure:number,
   uvindex:number,
   humidity:number,
   windspeed:number,
   [key:string]:any
}
// type Dweek={
//     days:Week [];
// }
type Day = {
  hours: Hours[];
  [key: string]: any;
};

type TodayData = {
  days: Day[];
  [key: string]: any;
};

export default function Weatherdata({children}:Prop){
    const [cityname,setCity]=useState<string>("Mumbai");
    
    const [todaydata,SetToday]=useState<TodayData|null>(null)
    const [weekdata,Setweek]=useState<Week[]|null>(null)
    const [err,seterr]=useState("");
    const [loadingA,SetLoadingA]=useState(true)
    const [loadingB,SetLoadingB]=useState(true);
    useEffect(()=>{
       const my_api_key:string=import.meta.env.VITE_API_KEY;
       const url:string=`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityname}%2CUK/today?unitGroup=metric&key=${my_api_key}`
       axios(url).then((response)=>{
          SetToday(response.data);
          SetLoadingA(false);
       }).catch(()=>{
           seterr("city not available")
          alert(`The city ${cityname} is not available`)
           SetLoadingA(false);
       })
    },[cityname])

    useEffect(()=>{
      const my_api_key:string=import.meta.env.VITE_API_KEY;
      const url:string=`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityname}%2CUK/next7days?unitGroup=metric&key=${my_api_key}`
       axios(url).then((response)=>{
        Setweek(response.data.days);
        SetLoadingB(false);
       }).catch(()=>{
           seterr("city not available")
           SetLoadingB(false);
       })
    },[cityname])
    return (
        <WeatherContext.Provider value={{todaydata,weekdata,setCity,err,cityname,loadingA,loadingB,SetLoadingA,SetLoadingB}}>
          {children}
        </WeatherContext.Provider>
    )
}
export function useWeather(){
    const context=useContext(WeatherContext);
    if(!context){
        throw new Error("useWeather should be inside weatherdata")
    }
    return context;
}

