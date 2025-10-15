type Props={
    data:number,
    day:string
}
export default function Progressbar({data,day}:Props){
    return (
    <div className="flex pt-2 pl-4">  
  <h1 className="text-white text-xl w-32 mr-1">{day}</h1>
  <div className="w-64 bg-gray-200 rounded-full dark:bg-gray-700 text-xl flex">
    <div className=" bg-blue-600  font-medium text-blue-100 text-center p-0.5 leading-none rounded-full " style={{width: `${data}%`}}>{data}%</div>
  </div>
   </div>  
    )
}