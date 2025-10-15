import Progressbar from "./Card/Progress";
import Averagecard from "./Card/Averagecard";
import Dayone from "./Card/Firstcard";
import Plotting from "./Card/Charts";
import { useState, useEffect } from "react";
import { weathericons, defaultWeather } from "./Utils";
import { useWeather } from "../WeatherContext";
import Loadbox from "./Loading";
type obj = {
  day: string;
  temp: number;
  icon: string;
  windspeed: number;
  humidity: number;
  pressure: number;
};

type WEATHER = {
  datetime: string;
  precipprob: number;
  temp: number;
  icon: string;
  pressure: number;
  uvindex: number;
  humidity: number;
  windspeed: number;
  [key: string]: any;
};

type RAINS = {
  precipprob: number;
  datetime: string;
  [key: string]: any;
};

type TEMP = {
  temp: number;
  datetime: string;
  icon: string;
  [key: string]: any;
};

type CHART = {
  pressure: number;
  humidity: number;
  datetime: string;
  [key: string]: any;
};

type Avg = {
  humidity: number;
  pressure: number;
  windidx: number;
  temp: number;
};

const week = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Tomorrowcard() {
  const { weekdata ,loadingB} = useWeather();

  const [temp, setTemp] = useState<TEMP[]>([]);
  const [rain, setRain] = useState<RAINS[]>([]);
  const [chartdata, setChartdata] = useState<CHART[]>([]);
  const [avdata, setAvdata] = useState<Avg | null>(null);
  const [data, setData] = useState<obj>({
    day: "2025-10-11",
    temp: 31,
    icon: "rain",
    windspeed: 34.5,
    humidity: 56,
    pressure: 260.08,
  });

  useEffect(() => {
    if (!weekdata) return; 

  
    const weatherinfo: WEATHER[] = weekdata.map(
      ({ datetime, precipprob, pressure, humidity, uvindex, temp, icon, windspeed }: WEATHER) => ({
        datetime,
        precipprob,
        pressure,
        humidity,
        uvindex,
        temp,
        icon,
        windspeed,
      })
    );

 
    const vartemp: TEMP[] = weatherinfo.slice(1, 7).map(({ temp, datetime, icon }) => ({ temp, datetime, icon }));
    setTemp(vartemp);

   
    const rainData: RAINS[] = weatherinfo.slice(0, 7).map(({ precipprob, datetime }) => ({ precipprob, datetime }));
    setRain(rainData);

   
    const chart: CHART[] = weatherinfo.slice(0, 7).map(({ pressure, humidity, datetime }) => ({ pressure, humidity, datetime }));
    setChartdata(chart);

    
    const Avpressure = (weatherinfo.reduce((sum, w) => sum + w.pressure, 0) / weatherinfo.length).toFixed(2);
    const Avtemp = (weatherinfo.reduce((sum, w) => sum + w.temp, 0) / weatherinfo.length).toFixed(2);
    const Avhumid = (weatherinfo.reduce((sum, w) => sum + w.humidity, 0) / weatherinfo.length).toFixed(2);
    const Avwind = (weatherinfo.reduce((sum, w) => sum + w.uvindex, 0) / weatherinfo.length).toFixed(2);

    setAvdata({
      pressure: Number(Avpressure),
      temp: Number(Avtemp),
      humidity: Number(Avhumid),
      windidx: Number(Avwind),
    });
    setData({
      day: weatherinfo[0].datetime,
      temp: weatherinfo[0].temp,
      icon: weatherinfo[0].icon,
      windspeed: weatherinfo[0].windspeed,
      humidity: weatherinfo[0].humidity,
      pressure: weatherinfo[0].pressure,
    });
  }, [weekdata]);

  return (
   ((loadingB)?(<Loadbox/>):(
     <div className="w-screen h-[calc(100vh-48px)] bg-[rgb(6,12,26)] grid grid-cols-8 gap-10 p-4 grid-rows-2">
      <Dayone className="col-span-2 bg-[rgb(187,215,236)] rounded-3xl" data={data} />

      {temp.map((item: TEMP, idx: number) => {
        const dateobj = new Date(item.datetime);
        const dayval = week[dateobj.getDay()];
        const { Icon, color_code } = weathericons[item.icon] || defaultWeather;

        return (
          <div className="col-span-1 bg-[rgb(18,28,49)] rounded-full flex flex-col items-center" key={idx}>
            <h1 className="text-white text-xl mt-8">{dayval}</h1>
            <hr className="bg-gray-200 my-2 text-white w-full" />
            <Icon className="text-7xl mt-5 mb-8" style={{ color: color_code }} />
            <h1 className="text-white text-4xl">{item.temp}°</h1>
          </div>
        );
      })}

      <Plotting data={chartdata} className="col-span-3 bg-[rgb(18,28,49)] rounded-3xl" />

      <div className="col-span-2 bg-[rgb(18,28,49)] rounded-3xl flex flex-col">
        <h1 className="text-white text-xl mt-1 ml-2">Average values</h1>
        {avdata && <Averagecard className="flex-1" Humidity={avdata.humidity} Windindex={avdata.windidx} Pressure={avdata.pressure} Temperature={avdata.temp} />}
      </div>

      <div className="col-span-3 bg-[rgb(18,28,49)] rounded-3xl">
        <h1 className="text-white text-xl ml-2 mt-1">Chances of Rain</h1>
        {rain.map((item: RAINS, idx: number) => {
          const dayval = week[new Date(item.datetime).getDay()];
          return <Progressbar data={item.precipprob} day={dayval} key={idx} />;
        })}
      </div>
    </div>
   ))
  );
}
