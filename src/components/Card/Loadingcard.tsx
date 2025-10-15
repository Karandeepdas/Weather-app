type obj={
    className:string
}
export default function Loader({className}:obj){
    return (
  <div className={`${className} flex animate-pulse space-x-4 bg-[rgb(18,28,49)] rounded-sm p-2 items-center`}>
    <div className="flex-1 space-y-6 py-1">
      <div className="h-2 rounded bg-gray-200"></div>
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-4 m-3">
          <div className="col-span-2 h-4 rounded bg-gray-200"></div>
          <div className="col-span-1 h-4 rounded bg-gray-200"></div>
        </div>
        <div className="h-2 rounded bg-gray-200 m-2"></div>
         <div className="grid grid-cols-4 gap-4 m-5">
          <div className="col-span-1 h-4 rounded bg-gray-200"></div>
          <div className="col-span-2 h-4 rounded bg-gray-200"></div>
          <div className="col-span-1 h-4 rounded bg-gray-200"></div>
        </div>
         <div className="grid grid-cols-3 gap-4 m-3">
          <div className="col-span-1 h-2 rounded bg-gray-200"></div>
          <div className="col-span-1 h-2 rounded bg-gray-200"></div>
        </div>
         <div className="grid grid-cols-3 gap-4 m-5">
          <div className="col-span-1 h-4 rounded bg-gray-200"></div>
          <div className="col-span-2 h-4 rounded bg-gray-200"></div>
        </div>

         <div className="grid grid-cols-3 gap-6 m-3">
          <div className="col-span-1 h-2 rounded bg-gray-200"></div>
          <div className="col-span-1 h-2 rounded bg-gray-200"></div>
           <div className="col-span-1 h-2 rounded bg-gray-200"></div>
        </div>
      </div>
    </div>
  </div>
    )
}