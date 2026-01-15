import React from 'react'
import { useEffect, useState } from "react";import { useContext } from "react";
import axios from "axios";

const WeatherClock = () => {
    const [timeDay, settimeDay] = useState()
    const [city, setcity] = useState("godhra");

    const [weather, setweather] = useState('')
    const [dateInitial, setDateInitial] = useState(new Date())
    const [day, setDay] = useState(["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"])
    const [month, setmonth] = useState(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] )
    
   var interval
   useEffect(() => {
     
    interval= setInterval(() => {
  
      var date = new Date()
      setDateInitial(date)
      settimeDay(`${day[date.getDay()]},${String(date.getHours()).padStart('2','0')}:${String(date.getMinutes()).padStart('2','0')}:${String(date.getSeconds()).padStart('2','0')} ${date.getHours()>=12?"PM":"AM"}`)
      
     
    }, 1000);
    return ()=>clearInterval(interval)
       }, [])
    
  useEffect(() => {
    async function fetchWeatherData() {
      var data = await axios(
        `http://api.weatherapi.com/v1/current.json?key=2493d23668be43a685670244261501&q=${city}`
      );
      setweather(data.data.current);
      console.log(data.data.current);
    }
    fetchWeatherData();
  }, []);

     
  return (
    <div className="weather">
              <div className="left">
                <div className="date">{dateInitial.getUTCDate()} {month[dateInitial.getMonth()]}, {dateInitial.getFullYear()}</div>
                <div className="day-time">{timeDay}</div>
                <div className="loc">Gujarat</div>
              </div>
              <div className="right">
                <div className="temp">{weather.temp_c+"°C"}</div>
                <div className="condition">{weather.condition?.text}</div>
                <div className="humidity">{"humidity: "+weather.humidity+"%"}</div>
                <div className="humidity">{"wind: "+weather.wind_kph+' k/h'}</div>
              </div>
            </div>
  )
}

export default WeatherClock