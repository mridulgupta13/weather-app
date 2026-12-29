
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
console.log("API KEY:", API_KEY);

const url='https://api.weatherapi.com/v1/current.json';

export const fetchWeather=async(city)=>{

    try{
        const response= await fetch(`${url}?key=${API_KEY}&q=${encodeURIComponent(city)}`);

        if(!response.ok){
            throw new Error("City not found or weather request failed");
        }

        const data= await response.json();
        return data;
    }catch(error){
        console.error("Weather API Error:", error.message);
        throw error;
    }
}