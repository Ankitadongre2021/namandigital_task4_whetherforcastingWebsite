import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Wonderland",
        feelsLike: 35.87,
        humidity: 50,
        temp: 32.79,
        tempMax: 32.79,
        tempMin: 32.79,
        weather: "overcast clouds",
    });

    let updateInfo =(newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <div style={{ textAlign:"center"}}> 
            <h2>Weather App </h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}