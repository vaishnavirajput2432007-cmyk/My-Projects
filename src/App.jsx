import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [city, setCity] = useState()
  const [weather, setWeather] = useState({
    temprature: "",
    windSpeed: ""
  })
  const api = "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

  function getWeather(e){
    e.preventDefault()
     fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=350785b259e220c35cdbe4ed83d53a3d`)
  .then(res => res.json())
  .then(res => {
    setWeather({
      temprature: res.main.temp,
      windSpeed: res.wind.speed
    })
  })
  }

  return (
    <div>
      <form onSubmit={getWeather} style={{border:'2px solid white',padding:'10px'}}>
    <h1>Weather Application</h1>
      <input type="text" onChange={(e)=>setCity(e.target.value)} style={{height:'40px',margin:'10px',fontSize:'20px',textAlign:'center'}} />
      <button type='submit'>Get Weather</button>
      <hr />
      Temprature: {weather.temprature} 
      <hr />
      WindSpeed: {weather.windSpeed}
      </form>
    </div>
  )
}

export default App
