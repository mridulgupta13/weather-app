import { useState } from 'react'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import { fetchWeather } from './components/WeatherAPI'
import WeatherDetails from './components/WeatherDetails'

import './App.css'

function App() {

  const [weatherDetails,setWeatherDetails] = useState(null);
  const [loading,setLoading]= useState(false);
  const [error,setError]= useState("");

  const handleSearch=async(city)=>{
    try{
      setLoading(true);
      setError("");

      const data= await fetchWeather(city);
      setWeatherDetails(data);
    }catch(error){
      setError(error.message);
      setWeatherDetails(null);
    }finally{
      setLoading(false);
    }
  }

  return (
    <>
      <div className='app'>
        <h1>Weather Now</h1>

        <SearchBar onSearch={handleSearch}/>

        {loading && <p>Loading weather...</p>}
        {error && <p className="error">{error}</p>}

        {weatherDetails && (
        <>
          <CurrentWeather weatherDetails={weatherDetails} />

          <WeatherDetails weatherDetails={weatherDetails} />
        </>
      )}
      </div>
    </>
  )
}

export default App
