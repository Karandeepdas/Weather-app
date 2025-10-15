import { FaTemperatureThreeQuarters } from "react-icons/fa6";
import { WiHumidity } from "react-icons/wi";
import { TbWind } from "react-icons/tb";
import { GiWindSlap } from "react-icons/gi";
type Props={
    className:string,
    Humidity:number,
    Temperature:number,
    Pressure:number,
    Windindex:number
}
export default function Averagecard({className,Humidity,Temperature,Pressure,Windindex}:Props){
   return (
    <div className={`${className} grid grid-cols-2 gap-4 p-2`}>
        <div className="col-span-1 bg-[rgb(14,20,33)] flex flex-col justify-center items-center rounded-2xl">
            <h1 className="text-xl text-white">Humidity</h1>
            <WiHumidity className="text-2xl text-white mt-1 mb-1"/>
            <h1 className="text-2xl text-white">{Humidity} g/m³</h1>
        </div>
        <div className="col-span-1 bg-[rgb(14,20,33)] flex flex-col justify-center items-center rounded-2xl">
            <h1 className="text-xl text-white">Tempertaure</h1>
            <FaTemperatureThreeQuarters className="text-white text-2xl mt-1 mb-1"/>
            <h1 className="text-2xl text-white">{Temperature} °C</h1>
        </div>
        <div className="col-span-1 bg-[rgb(14,20,33)] flex flex-col justify-center items-center rounded-2xl">
            <h1 className="text-xl text-white">Pressure</h1>
            <GiWindSlap className="text-white text-2xl mt-1 mb-1"/>
            <h1 className="text-2xl text-white">{Pressure} PA</h1>
        </div>
        <div className="col-span-1 bg-[rgb(14,20,33)] flex flex-col justify-center items-center rounded-2xl">
            <h1 className="text-xl text-white">Windindex</h1>
            <TbWind className="text-white text-2xl mt-1 mb-1"/>
            <h1 className="text-2xl text-white">{Windindex} m/s</h1>
        </div>
    </div>
   )
  
}