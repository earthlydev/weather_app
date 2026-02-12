import sky from './assets/sky.jpg'
import LocationInput from './LocationInput';

const LandingPageForm = ({ onWeatherDisplay }) => {   
    return (
        <div className='card'>
            <h1 className='location-h1'>Enter a Location to Get the Forecasts</h1>
            <p>Don't worry! We won't save your information unless you approve.</p>
            <img src={sky} />
            <LocationInput onWeatherDisplay={onWeatherDisplay} />
        </div>
    );
};

export default LandingPageForm; 