function WeatherHero({ weather }) {
  if (!weather) return null;

  const icon = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  return (
    <div className="card hero">

      <img
        src={icon}
        alt="Weather Icon"
        className="weather-icon"
      />

      <h2>{Math.round(weather.main.temp)}°C</h2>

      <h3>
        {weather.name}, {weather.sys.country}
      </h3>

      <p>{weather.weather[0].description}</p>

    </div>
  );
}

export default WeatherHero;