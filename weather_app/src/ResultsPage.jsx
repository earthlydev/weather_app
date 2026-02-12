import NewLocationForm from "./NewLocationForm";
import WeatherDisplay from "./WeatherDisplay";

const ResultsPage = ({ weatherData, onWeatherDisplay }) => {
  return (
    <div className="main">
      <NewLocationForm onWeatherDisplay={onWeatherDisplay} />
      <WeatherDisplay weatherData={weatherData} />
    </div>
  );
};

export default ResultsPage;
