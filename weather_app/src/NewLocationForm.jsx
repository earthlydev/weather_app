import LocationInput from './LocationInput';
import './style/index.css'

const NewLocationForm = ({ onWeatherDisplay }) => {
    return (
        <div className="card">
            <h3>Want to see weather for another location?</h3>
            <LocationInput onWeatherDisplay={onWeatherDisplay} />
        </div>
    )
}

export default NewLocationForm;