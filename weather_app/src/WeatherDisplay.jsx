const WeatherDisplay = ({ weatherData }) => {
  return (
    <div className="card">
      <h2>
        Displaying weather for {weatherData.location.name}, {weatherData.location.region}
      </h2>
      <p>
        Last Updated Time: {new Date(weatherData.current.last_updated.replace(' ', 'T')).toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'numeric',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                })}
      </p>
      <img
        src={`http:${weatherData.current.condition.icon}`}
      />
      {/* Need to handle conversion C/F */}
      <p>
        Current Temperature <br></br> 
        <span className="current-temp">{weatherData.current.temp_f}° F</span>
      </p>
      <p className="tooltip">View More
        <span className="tooltiptext">View more forecast information</span>
      </p>
    </div>
  );
};

export default WeatherDisplay;
