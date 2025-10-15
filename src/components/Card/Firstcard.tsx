import { weathericons,defaultWeather } from "../Utils";
type obj={
    day:string,
    temp:number,
    icon:string,
    windspeed:number,
    humidity:number,
    pressure:number
}
type Prop={
    className:string,
    data:obj;
}
export default function Dayone({className,data}:Prop){
    const dateobj=new Date(data.day)
    const weekval=["Sunday","Monday","Tuesday","wedesday","Thursday","Friday","Saturday"]
    const currday=weekval[dateobj.getDay()];
    // console.log("# day of first week")
    // console.log(data);
    const {Icon,color_code}=weathericons[data.icon]||defaultWeather;
    return (
        <div className={`${className} flex flex-col`}>
            <div className="flex bg-[rgb(174,202,223)] rounded-t-3xl pl-2 pt-1 pb-1">
              <h1 className="text-2xl font-serif">{currday}</h1>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-1 p-1">
                <div className="col-span-1">
                <h1 className="text-6xl font-bold mt-3 ml-1">{data.temp}°</h1>
                <h1 className="text-base mt-6 ml-1 font-bold">Windspeed:{data.windspeed}km/h</h1> 
                <h1 className="text-base mt-2 ml-1 font-bold mx-1">Humidity: {data.humidity} g/m³</h1>
                <h1 className="text-base mt-2 ml-1 font-bold">Pressure: {data.pressure} PA</h1>
                </div>
                <div className="col-span-1 flex flex-col items-center pt-4">
                   <Icon className="text-8xl" style={{color:color_code}}/>
                   <h1 className="text-xl font-serif mt-3">{data.icon}</h1>
                </div>
            </div>
        </div>
    )
}