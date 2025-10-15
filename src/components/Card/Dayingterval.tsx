import {weathericons,defaultWeather} from "../Utils";
type Props={
    className:string,
    intervals:obj[]
}
type obj={
    temp:number,
    datetime:string,
    icon:string,
}
export default function Timewisestatus({className,intervals}:Props){
    return (
        <div className={`${className}`}>
            <h1 className="text-white text-xl pl-4 pt-2">Today's forecast</h1>
            <div className="grid grid-cols-6 gap-10 p-6">
                {intervals.map((item,idx)=>{
            const { Icon: IconComponent, color_code} = weathericons[item.icon] || defaultWeather;
                return(
              <div className="flex flex-col col-span-1 items-center bg-[rgb(14,20,33)] pt-4 pb-4 rounded-2xl" key={idx}>
                <h1 className="text-xl text-white">{item.datetime.slice(0,5)}</h1>
                 <IconComponent className="text-5xl mt-10 mb-10" style={{color:color_code}}/>
                <h1 className="text-xl text-white">{item.temp}°C</h1>
              </div>
                )
              })}
            </div>
        </div>
    )
}