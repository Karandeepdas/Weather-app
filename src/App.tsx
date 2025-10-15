import './App.css'
import Navbar from './components/Navbar'
import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Presentday from './components/Presenday'
import Tomorrowcard from './components/Tomorrow'
import Weatherdata from './WeatherContext'
const App:React.FC=()=>{
  return (
    <BrowserRouter>
    <Weatherdata>
    <div >
       <Navbar/>
       <Routes>
        <Route path='/' element={<Presentday/>}/>
        <Route path='/tomorrow' element={<Tomorrowcard/>}/>
        <Route path='/next-week' element={<Tomorrowcard/>}/>
       </Routes>
    </div>
    </Weatherdata>
    </BrowserRouter>
  )
}

export default App
