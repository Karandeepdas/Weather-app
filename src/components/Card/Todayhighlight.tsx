import { MdOutlineAir, MdVisibility} from "react-icons/md";
import { WiHumidity } from "react-icons/wi";
import { GiPaperWindmill } from "react-icons/gi";

type data={
    Humidity:number,
    Air_index:number,
    pressure:number ,
    visibility:number,
    className:string
}
export default function({Humidity,Air_index,pressure,visibility,className}:data){
    return (
        <div className={`${className} bg-[rgb(18,28,49)] rounded-xl`}>
          <h1 className="text-xl text-white ml-2 mt-2">Today's Highlight</h1>
          <div className=" grid grid-cols-4 p-4 gap-4 ">
          <div className="col-span-1 flex flex-col pt-4 pb-12 items-center bg-[rgb(14,20,33)] rounded-2xl">
             <h1 className="text-white text-3xl font-serif">Humidity</h1>
             <WiHumidity className="text-white text-6xl mt-3 mb-3"/>
             <h2 className="text-white text-4xl">{Humidity} gm/m³</h2>
          </div>
          <div className="col-span-1 flex flex-col items-center bg-[rgb(14,20,33)] rounded-2xl pt-4">
             <h1 className="text-white text-3xl font-serif">Pressure</h1>
             <GiPaperWindmill className="text-white text-5xl mt-3 mb-3"/>
             <h2 className="text-white text-4xl">{pressure} PA</h2>
          </div>
         <div className="col-span-1 flex flex-col items-center bg-[rgb(14,20,33)] rounded-2xl pt-4">
             <h1 className="text-white text-3xl font-serif">Air Index</h1>
             <MdOutlineAir className="text-white text-5xl mt-3 mb-3"/>
             <h2 className="text-white text-4xl">{Air_index} W/m2</h2>
          </div>
        <div className="col-span-1 flex flex-col items-center bg-[rgb(14,20,33)] rounded-2xl pt-4">
             <h1 className="text-white text-3xl font-serif">visibility</h1>
             <MdVisibility className="text-white text-5xl mt-3 mb-3"/>
             <h2 className="text-white text-4xl">{visibility} KM</h2>
          </div>
          </div>
        </div>
    )
}