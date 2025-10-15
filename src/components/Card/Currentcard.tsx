import { weathericons,defaultWeather } from "../Utils";
type data={
    city:string,
    day:string,
    temperature:number,
    className:string,
    icon:string
}
const week=["Sunday","Monday","Tuesday","wedesday","Thursday","Friday","Saturday"]
export default function Currenttime(Prop:data){
      const dayval=new Date(Prop.day);
      const day=week[dayval.getDay()];
      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
       const formattedDate = dayval.toLocaleDateString('en-US', options);
      const {Icon}=weathericons[Prop.icon]||defaultWeather;
      return (
        <div className={`grid grid-cols-2 ${Prop.className} bg-[rgb(18,28,49)] gap-1 p-2`}>
            <div className="col-span-1  p-2">
             <div className="pl-3 pr-5 pt-2 pb-2 rounded-2xl bg-[rgb(116,43,236)] inline-flex">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 fill-white">
            <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
             </svg>
              <h2 className="text-white">{Prop.city}</h2></div> 
              <h1 className="font-serif text-[45px] text-white">{day}</h1>
              <p className="font-mono text-sm text-white">{formattedDate}</p>
              <h1 className="font-serif text-[65px] text-white">{Prop.temperature}°C</h1>
            </div>
            <div className="col-span-1 flex justify-center items-center ">
              <Icon className="text-[150px] text-white"/>
            </div>
        </div>
      )
}