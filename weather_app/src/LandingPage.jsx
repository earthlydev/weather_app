import LandingPageForm from './LandingPageForm';

const LandingPage = ({ onWeatherDisplay }) => {
    return (
        <div className="main">
            <div className='intro'>
                <h1>Don't Get Caught in the Rain</h1>
                <p>Get accurate real time weather forecasts.</p>
            </div>
            <LandingPageForm onWeatherDisplay={onWeatherDisplay} />
        </div>
    );
};

export default LandingPage;