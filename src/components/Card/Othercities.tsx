import { FaCloudRain } from "react-icons/fa";
type prop={
        className:string,
        data:obj []
}
type obj={
    city:string,
    temperature:number,
    status:string
}

export default function Othercities({className,data}:prop){

    return(
        <div className={`${className} flex flex-col`}>
            <h1 className="text-xl text-gray-500 pl-2">Other Cities</h1>
            <div className="grid grid-cols-2 gap-4 p-2 flex-1">
            {
                data.map((item,idx)=>(
                  <div className="col-span-1 grid grid-cols-2 bg-[rgb(14,20,33)] rounded-4xl" key={idx}>
                    <div className="col-span-1 flex flex-col items-center pt-4">
                    <h1 className="text-3xl text-white">{item.temperature}°</h1>
                    <h1 className="text-sm text-white mt-2">{item.city}</h1>
                    </div>
                    <div className="col-span-1 flex items-center justify-center">
                      <FaCloudRain className="text-6xl text-white"/>
                    </div>
                  </div>
                ))
            }
            </div>
        </div>
    )
}