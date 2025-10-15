import { Tooltip,AreaChart,XAxis,YAxis,CartesianGrid,Area } from "recharts"
type Prop={
    data:obj[];
    className:string
}
type obj={
    datetime:string,
    pressure:number,
    humidity:number
}
const week=["Sunday","Monday","Tuesday","wedesday","Thursday","Friday","Saturday"]
export default function Plotting({data,className}:Prop){
 
   const chartdata=data.map(({datetime,pressure,humidity}:obj)=>{
      const day=new Date(datetime);
      const dayval=week[day.getDay()];
      return {
           name:dayval,
           P:pressure,
           H:humidity
      }
   })
 
    return(
    <div className={`${className} flex flex-col justify-center items-center`}>
        <h1 className="text-white text-xl">Pressure and Humidity</h1>
        <AreaChart  data={chartdata} width={570} height={250}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ee121dff" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#ee121dff" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
            </linearGradient>
        </defs>
        <XAxis dataKey="name" />
        <YAxis yAxisId="left" orientation="left" domain={[1000, 1050]} />
        <YAxis yAxisId="right" orientation="right" domain={[50, 100]} />
        {/* <YAxis /> */}
        <CartesianGrid stroke="#ccc" strokeWidth={0.3}/>
        <Tooltip />
        <Area type="monotone" dataKey="P" stroke="#ee121dff" fillOpacity={1} fill="url(#colorUv)" yAxisId="left"/>
        <Area type="monotone" dataKey="H" stroke="#82ca9d" fillOpacity={1} fill="url(#colorPv)" yAxisId="right"/>
        </AreaChart>
    </div>
    )
}