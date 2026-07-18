function WeatherCards({ weather }) {

  if (!weather) return null;

  const sunrise = new Date(weather.sys.sunrise * 1000)
    .toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

  const sunset = new Date(weather.sys.sunset * 1000)
    .toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

  return (

    <div className="cards">

      <div className="card info">
        <h4>💧 Humidity</h4>
        <p>{weather.main.humidity}%</p>
      </div>

      <div className="card info">
        <h4>💨 Wind</h4>
        <p>{weather.wind.speed} m/s</p>
      </div>

      <div className="card info">
        <h4>☁ Pressure</h4>
        <p>{weather.main.pressure} hPa</p>
      </div>

      <div className="card info">
        <h4>🌡 Feels Like</h4>
        <p>{Math.round(weather.main.feels_like)}°C</p>
      </div>

      <div className="card info">
        <h4>🌅 Sunrise</h4>
        <p>{sunrise}</p>
      </div>

      <div className="card info">
        <h4>🌇 Sunset</h4>
        <p>{sunset}</p>
      </div>

      <div className="card info">
        <h4>👁 Visibility</h4>
        <p>{weather.visibility / 1000} km</p>
      </div>

      <div className="card info">
        <h4>🌍 Country</h4>
        <p>{weather.sys.country}</p>
      </div>

    </div>

  );

}

export default WeatherCards;