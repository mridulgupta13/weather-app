import React from "react";
import styles from './WeatherDetails.module.css';

const WeatherDetails=({weatherDetails})=>{

    if(!weatherDetails){
        return null;
    }

    const details = [
    {
      title: "Feels Like",
      value: `${Math.round(weatherDetails.current.feelslike_c)}°`,
    },
    {
      title: "Humidity",
      value: `${weatherDetails.current.humidity}%`,
    },
    {
      title: "Wind",
      value: `${weatherDetails.current.wind_kph} km/h`,
    },
    {
      title: "Precipitation",
      value: `${weatherDetails.current.precip_mm} mm`,
    },
  ];

  return(
    <>
    <div className={styles.weatherDetails}>
        {details.map((weather,index)=>(
            <div className={styles.detailCard} key={index}>
                <h3>{weather.title}</h3>
                <p>{weather.value}</p>
            </div>
        ))}
    </div>
    </>
  )
}

export default WeatherDetails