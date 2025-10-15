import Loader from "./Card/Loadingcard"
import { Toaster } from "react-hot-toast"
export default function Loadbox(){
    return (
        <div className="w-screen h-[calc(100vh-48px)] bg-[rgb(6,12,26)] grid grid-cols-5 grid-rows-2 gap-6 p-4">
            <Toaster position="top-center" reverseOrder={false} />
            <Loader className="col-span-2"/>
            <Loader className="col-span-1"/>
            <Loader className="col-span-2"/>
            <Loader className="col-span-2"/>
            <Loader className="col-span-2"/>
            <Loader className="col-span-1"/>
        </div>
    )
}