import React from "react";
import styles from "./CurrentWeather.module.css";

const CurrentWeather=({weatherDetails})=>{

    if(!weatherDetails){
        return null;
    }

    return(
        <>
        <div className={styles.currentWeather}>
            <div className={styles.weatherLocation}>
                <h3>{weatherDetails.location.name} ,{" "}
                {weatherDetails.location.country}</h3>
                <p>{weatherDetails.location.localtime}</p> 
            </div>
            <div className={styles.tempDetails}>
                <img src={weatherDetails.current.condition.icon}
                alt={weatherDetails.current.condition.text}
                />
                <p>{weatherDetails.current.condition.text}</p>
                <p>{weatherDetails.current.temp_c}°C</p>
            </div>
        </div>
        </>
    )
}

export default CurrentWeather