import { useState } from 'react';
import './style/LocationInput.css'

const LocationInput = ({ onWeatherDisplay }) => {
    const [location, setLocation] = useState('');
    const [suggestions, setSuggestions] = useState([]);

    const APIKEY = import.meta.env.VITE_WEATHER_API_KEY;  
    const BASEURL = import.meta.env.VITE_WEATHER_API_BASE_URL;

    const handleChange = (e) => {
        const input = e.target.value;
        setLocation(input);
        if (input) {
            getSuggestions(input);
        } else {
            setSuggestions([]);
        }
    };

    const getSuggestions = async (input) => {
        try {
            const response = await fetch(`${BASEURL}/search.json?key=${APIKEY}&q=${encodeURIComponent(input)}`);
            const data = await response.json();
            setSuggestions(data);
        } catch (error) {
            console.error("Error getting suggestions:", error);
        }
    };

    const getUserLocation = async () => {
        try {
            const response = await fetch(`${BASEURL}/ip.json?key=${APIKEY}&q=auto:ip`);
            const data = await response.json();
            const currentLocation = data.city; 
            setLocation(currentLocation);
            onWeatherDisplay(currentLocation);
        } catch (error) {
            console.error("Error fetching location from IP:", error);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onWeatherDisplay(location);
    };

    const handleSuggestionClick = (suggestion) => {
        setLocation(suggestion.name);
        onWeatherDisplay(suggestion.name);
    };

    return (
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="City, State or ZIP Code"
                    value={location}
                    onChange={handleChange}
                />
                {suggestions.length > 0 && (
                    <ul className="suggestions-list">
                        {suggestions.map((suggestion) => (
                            <li key={suggestion.id} onClick={() => handleSuggestionClick(suggestion)}>
                                {suggestion.name}, {suggestion.country}
                            </li>
                        ))}
                    </ul>
                )}
                <button type="submit">Submit</button>
                <p className="get-location" onClick={getUserLocation}>
                    or get my current location
                </p>
            </form>
    );
};

export default LocationInput;