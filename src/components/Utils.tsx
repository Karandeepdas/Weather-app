import { IoSunny ,IoThunderstorm ,IoMoonSharp,IoCloudyNight } from "react-icons/io5";
import { FaCloudSun ,FaRegSnowflake} from "react-icons/fa";
import { IoIosRainy,IoIosCloudy } from "react-icons/io";
import { BsCloudRainHeavyFill,BsCloudFog2Fill } from "react-icons/bs";
import { GiHeatHaze } from "react-icons/gi";
import { RiMistFill } from "react-icons/ri";
import type { IconType } from 'react-icons';


type obj={
    Icon:IconType,
    color_code:string
}
export const weathericons: Record<string,obj> = {
   "clear-day":{Icon: IoSunny,color_code:"#FFD700"},
   "clear-night":{Icon:IoMoonSharp,color_code:"#8AB4F8"},
   "partly-cloudy-day":{Icon:FaCloudSun,color_code:"#C0C0C0"},
   "partly-cloudy-night":{Icon:IoCloudyNight,color_code:"#9BB0C8"},
   "light rain":{Icon:IoIosRainy,color_code:"#81D4FA"},
   "rain":{Icon:BsCloudRainHeavyFill,color_code:"#4FC3F7"},
   "thunderstorm":{Icon:IoThunderstorm,color_code:"#FF8A65"},
   "snow":{Icon:FaRegSnowflake,color_code:"#E0F7FA"},
   "fog":{Icon:BsCloudFog2Fill,color_code:"#CFD8DC"},
   "haze":{Icon:GiHeatHaze,color_code:"#FFCC80"},
   "mist":{Icon:RiMistFill,color_code:"#B0BEC5"}
}

export const defaultWeather: obj = { Icon: IoIosCloudy, color_code: "#FFD700" }
