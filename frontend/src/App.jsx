import { useEffect, useState } from "react";

import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherHero from "./components/WeatherHero";
import WeatherCards from "./components/WeatherCards";
import Forecast from "./components/Forecast";
import TemperatureChart from "./components/TemperatureChart";

import { getWeather } from "./services/api";

function App() {

  const [city, setCity] = useState("Hyderabad");

  const [weather, setWeather] = useState(null);

  const searchWeather = async () => {

    try {

      const data = await getWeather(city);

      setWeather(data);

    } catch (error) {

      alert("City not found");

      console.log(error);

    }

  };

  useEffect(() => {

    searchWeather();

  }, []);

  return (

    <div className="app">

      <h1 className="heading">
        🌤 Weather Dashboard
      </h1>

      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={searchWeather}
      />

      <WeatherHero weather={weather} />

      <WeatherCards weather={weather} />

      <Forecast />

      <TemperatureChart />

    </div>

  );

}

export default App;