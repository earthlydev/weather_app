import { useState } from 'react';
import Nav from './Nav';
import LandingPage from './LandingPage';
import ResultsPage from './ResultsPage';
import './style/App.css';

const App = () => {
    const [showLanding, setShowLanding] = useState(true);
    const [weatherData, setWeatherData] = useState(null);

    const handleWeatherDisplay = async (location) => {
        const APIKEY = import.meta.env.VITE_WEATHER_API_KEY; 
        const BASEURL = import.meta.env.VITE_WEATHER_API_BASE_URL;
        
        try {
            const response = await fetch(`${BASEURL}/current.json?key=${APIKEY}&q=${encodeURIComponent(location)}`);
            const data = await response.json();
            setWeatherData(data);
            setShowLanding(false);
        } catch (error) {
            console.error('Error fetching weather data:', error);    
        }
    };

    return (
        <>
            <Nav />
            {showLanding ? ( 
                <LandingPage onWeatherDisplay={handleWeatherDisplay} /> 
            ) : (
                <ResultsPage weatherData={weatherData} onWeatherDisplay={handleWeatherDisplay}/>
            )}
        </>
    );
};

export default App;